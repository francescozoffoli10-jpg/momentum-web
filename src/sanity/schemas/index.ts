import { schemas as tenantSchemas } from './tenant'
import { siteEvent } from './siteEvent'
import { teatroShow } from './teatroShow'
import { teatroConfig } from './teatroConfig'
import { cuponApp } from './cuponApp'

export const schemaTypes = [...tenantSchemas, siteEvent, teatroShow, teatroConfig, cuponApp]
