import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: 'e62e8c48cb1f4f7db8d96ea9f7f0d620'
                    }
                    br0: {
                        table: 'sys_script'
                        id: 'efe88d95c0ab452ab9aed5b2bedb887c'
                    }
                    cs0: {
                        table: 'sys_script_client'
                        id: '06093d10ff5e49c2b55de60e4161a4ed'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'cc7ac161e3454b0c82680919ada89f16'
                    }
                    src_server_script_ts: {
                        table: 'sys_module'
                        id: '4f381d53244d42598e45a2cd6d9388c0'
                    }
                }
            }
        }
    }
}
