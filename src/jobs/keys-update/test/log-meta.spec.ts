import { Test, TestingModule } from '@nestjs/testing';
import { LOGGER_PROVIDER } from '@lido-nestjs/logger';
import { SchedulerRegistry } from '@nestjs/schedule';
import { ConfigService } from 'common/config';
import { JobService } from 'common/job';
import { PrometheusService } from 'common/prometheus';
import { ExecutionProviderService } from 'common/execution-provider';
import { StakingRouterService } from 'staking-router-modules/staking-router.service';
import { StakingRouterFetchService } from 'staking-router-modules/contracts';
import { ElMetaStorageService } from 'storage/el-meta.storage';
import { SRModuleStorageService } from 'storage/sr-module.storage';
import { EntityManager } from '@mikro-orm/knex';
import { KeysUpdateService } from '../keys-update.service';
import { StakingModuleUpdaterService } from '../staking-module-updater.service';

describe('KeysUpdateService update: logged execution layer meta', () => {
  const currElMeta = { number: 100, hash: '0xprev', timestamp: 1000 };

  // MikroORM hangs the ORM metadata off an entity through non-enumerable own properties, and the log
  // formatter reads every own property, enumerable or not
  const entityLike = () => {
    const meta = { blockNumber: 100, blockHash: '0xprev', timestamp: 1000, lastChangedBlockHash: '0xold' };
    Object.defineProperty(meta, '__helper', { value: { metadata: 'the whole entity graph' }, enumerable: false });
    return meta;
  };

  it('logs the meta fields without the ORM internals', async () => {
    const log = jest.fn();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        { provide: LOGGER_PROVIDER, useValue: { log, warn: jest.fn(), error: jest.fn() } },
        { provide: ConfigService, useValue: { get: jest.fn() } },
        { provide: JobService, useValue: {} },
        { provide: SchedulerRegistry, useValue: {} },
        { provide: StakingRouterService, useValue: {} },
        { provide: StakingRouterFetchService, useValue: {} },
        { provide: ElMetaStorageService, useValue: { get: jest.fn().mockResolvedValue(entityLike()) } },
        { provide: EntityManager, useValue: {} },
        { provide: ExecutionProviderService, useValue: { getBlock: jest.fn().mockResolvedValue(currElMeta) } },
        { provide: SRModuleStorageService, useValue: {} },
        { provide: PrometheusService, useValue: {} },
        { provide: StakingModuleUpdaterService, useValue: {} },
        KeysUpdateService,
      ],
    }).compile();

    expect(await module.get(KeysUpdateService).update()).toBeUndefined();

    const [, payload] = log.mock.calls.find(
      ([message]) => message === 'Fetched current execution meta and meta from database',
    );
    expect(Object.getOwnPropertyNames(payload.prevElMeta)).toEqual([
      'blockNumber',
      'blockHash',
      'timestamp',
      'lastChangedBlockHash',
    ]);
  });
});
