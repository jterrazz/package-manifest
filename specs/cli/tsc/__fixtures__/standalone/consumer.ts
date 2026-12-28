import type { SiteDefinition } from '@jterrazz/manifest';
import { audit } from '@jterrazz/manifest/testing';
import type { AuditRunner } from '@jterrazz/manifest/testing';

declare const site: SiteDefinition;
declare const runner: AuditRunner;

audit.website(
    {
        fetch: async (path) => ({ body: { text: path }, location: undefined, status: 200 }),
        visit: async () => ({ errors: { text: '' } }),
    },
    site,
    runner,
);
