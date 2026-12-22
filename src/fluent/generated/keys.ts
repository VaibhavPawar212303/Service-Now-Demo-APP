import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    atf_incident_load_message: {
                        table: 'sys_atf_test'
                        id: 'abc820a1df7a4f9689cbc2dc6d004292'
                    }
                    atf_incident_state_message: {
                        table: 'sys_atf_test'
                        id: 'fc1fc207364142a993a29b48a374d3cf'
                    }
                    atf_load_assert: {
                        table: 'sys_atf_step'
                        id: '86415a5d3b164bd2a908474d4bbdf1fa'
                    }
                    atf_load_open: {
                        table: 'sys_atf_step'
                        id: '7729149e6c6548f99d604426d632780b'
                    }
                    atf_load_user: {
                        table: 'sys_atf_step'
                        id: '1f5d56f40b3d4ef5aad0c7649206dda3'
                    }
                    atf_state_assert_message: {
                        table: 'sys_atf_step'
                        id: '24909d6614724e338c7d6d49d85cd276'
                    }
                    atf_state_insert: {
                        table: 'sys_atf_step'
                        id: 'a2ef97d768874a31801fa6c1d7b47d6a'
                    }
                    atf_state_open: {
                        table: 'sys_atf_step'
                        id: '207f334614ef4b988a038ed5b57993fa'
                    }
                    atf_state_save: {
                        table: 'sys_atf_step'
                        id: 'dc259a15d9b14fe2aedada63ec9f047d'
                    }
                    atf_state_set: {
                        table: 'sys_atf_step'
                        id: '11a90de4de5140e58c2615452b78d376'
                    }
                    atf_state_user: {
                        table: 'sys_atf_step'
                        id: 'f94f68412d8745b699a752370044092f'
                    }
                    atf_state_validate: {
                        table: 'sys_atf_step'
                        id: '8a67e887814948189f3c852992da7b74'
                    }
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
                composite: [
                    {
                        table: 'sys_variable_value'
                        id: '089842b35d4c42cd8dbdcd04a2fc5ffd'
                        key: {
                            document_key: 'f94f68412d8745b699a752370044092f'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '0a5c658d6589428592f1e6d84383cc02'
                        key: {
                            id: 'a2ef97d768874a31801fa6c1d7b47d6a'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '11447ec654764637915126d9436895b4'
                        key: {
                            document_key: 'a2ef97d768874a31801fa6c1d7b47d6a'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1237db2ee3cb4c68945e8b408e4d7c6e'
                        key: {
                            document_key: '207f334614ef4b988a038ed5b57993fa'
                            variable: 'c2eb56e853422110248dddeeff7b1261'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '16fb51d8ab63476d8b78318346646fa6'
                        key: {
                            document_key: '7729149e6c6548f99d604426d632780b'
                            variable: '3a662f60a3023110571967d1361e6134'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '22b3028f2d1e4ad5b4c8b11ad3585183'
                        key: {
                            document_key: '1f5d56f40b3d4ef5aad0c7649206dda3'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2391b49cefc84abbbf80b08c974e2395'
                        key: {
                            document_key: 'f94f68412d8745b699a752370044092f'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '335155d23a554f5e85ef3c1a81452bfc'
                        key: {
                            document_key: 'dc259a15d9b14fe2aedada63ec9f047d'
                            variable: '535cb5ab53233300f06fddeeff7b1247'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '419b2d72bb1d4268991a311797798c5d'
                        key: {
                            id: '207f334614ef4b988a038ed5b57993fa'
                            table: 'var__m_atf_input_variable_5f2e0e535332120028bc29cac2dc34d3'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '430e837646bc40ab943773822c15c3ea'
                        key: {
                            document_key: '207f334614ef4b988a038ed5b57993fa'
                            variable: '6e55da4e53a0220002c6435723dc34a0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4dbd447e3c9943e68a9f83a459e95861'
                        key: {
                            document_key: 'dc259a15d9b14fe2aedada63ec9f047d'
                            variable: '7c5f6d2353e0220002c6435723dc34f6'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5805d8dce5f54e7aba97c234f888cec4'
                        key: {
                            document_key: 'f94f68412d8745b699a752370044092f'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '58e5b652ffe54b53be3dbb27191b1ef0'
                        key: {
                            document_key: '207f334614ef4b988a038ed5b57993fa'
                            variable: '74d6e7a0a3023110571967d1361e616b'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5ead9cbea3134faa80067966a7c60a10'
                        key: {
                            document_key: '11a90de4de5140e58c2615452b78d376'
                            variable: '946f3c1a0f23330072e6452bc4767eda'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '67bc46e6fac4403d830edc8122a3eda2'
                        key: {
                            document_key: '1f5d56f40b3d4ef5aad0c7649206dda3'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '69af51b2843549dcb694463a5231764c'
                        key: {
                            document_key: '11a90de4de5140e58c2615452b78d376'
                            variable: '424ca6465320220002c6435723dc34b5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6bda61a741b04c6dad211f3c8f1578a5'
                        key: {
                            document_key: '8a67e887814948189f3c852992da7b74'
                            variable: '67400008676003007ba405225685efa4'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '71a0127e3e1e4252ad2297ac2902f661'
                        key: {
                            document_key: '207f334614ef4b988a038ed5b57993fa'
                            variable: '17d732a9c7a333005e5c45b881c26007'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '71b9f8a09eb54ff9ae6d175bf931fcca'
                        key: {
                            document_key: '11a90de4de5140e58c2615452b78d376'
                            variable: 'b3dba2465320220002c6435723dc34f0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '745cde75162046c78a00a2bb22d0aaa8'
                        key: {
                            document_key: '1f5d56f40b3d4ef5aad0c7649206dda3'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7590fd33c3814911be09cb1da69cf898'
                        key: {
                            document_key: '8a67e887814948189f3c852992da7b74'
                            variable: 'cbddfa135320220002c6435723dc3415'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '761868e14ee744f8b4c0e05415d943c5'
                        key: {
                            document_key: '8a67e887814948189f3c852992da7b74'
                            variable: 'ff6e125353a0220002c6435723dc3442'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7dc669f2615d422a87fee3fc398c0f71'
                        key: {
                            document_key: 'dc259a15d9b14fe2aedada63ec9f047d'
                            variable: '334ea2f153212110248dddeeff7b1255'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7de22cef1332425f91c6c2964cece7cd'
                        key: {
                            document_key: 'dc259a15d9b14fe2aedada63ec9f047d'
                            variable: '3eee292353e0220002c6435723dc343c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '82377c26c7fe4a3f8f5be54ae76d5f2b'
                        key: {
                            document_key: 'a2ef97d768874a31801fa6c1d7b47d6a'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '89723ed9b8f24d3fa950e7b45ef935fe'
                        key: {
                            document_key: '8a67e887814948189f3c852992da7b74'
                            variable: '6aad5a575360220002c6435723dc34b0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8cb17e9ad6e542988a7d61a5598cab02'
                        key: {
                            document_key: 'dc259a15d9b14fe2aedada63ec9f047d'
                            variable: '7600f16353e0220002c6435723dc34d5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '91ae61c4ddc5481eb64f7925d250a19a'
                        key: {
                            document_key: '1f5d56f40b3d4ef5aad0c7649206dda3'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '91b126b44d27447a8ca418f81a77ce9a'
                        key: {
                            document_key: '8a67e887814948189f3c852992da7b74'
                            variable: '52ed1e5b5360220002c6435723dc3421'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '93077dff9e514d17bf71d4198649a8e6'
                        key: {
                            document_key: '1f5d56f40b3d4ef5aad0c7649206dda3'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9d8a2f450cf641a09b7748c5621df5d5'
                        key: {
                            document_key: '207f334614ef4b988a038ed5b57993fa'
                            variable: 'b124164e53a0220002c6435723dc34c5'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '9ffd2faec9e54296b3319611849bf00c'
                        key: {
                            id: '8a67e887814948189f3c852992da7b74'
                            table: 'var__m_atf_input_variable_1f39a288df60220062fe6c7a4df2639d'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a002f7efde8f48d4a67224f4f4516434'
                        key: {
                            document_key: '7729149e6c6548f99d604426d632780b'
                            variable: 'bb84ed825320220002c6435723dc3400'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'aba37d2f3cb34d63a86cc969ddd94da5'
                        key: {
                            document_key: '86415a5d3b164bd2a908474d4bbdf1fa'
                            variable: 'e216835dffdf3210f972ffffffffff53'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'af79549e474d4590817aef544e1fca9f'
                        key: {
                            document_key: '7729149e6c6548f99d604426d632780b'
                            variable: '27d4e1c25320220002c6435723dc3486'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b5cc5a7d831e4fb2aa3eb82f3fe4ad5a'
                        key: {
                            document_key: 'f94f68412d8745b699a752370044092f'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'bbec8b64a64c4fcdbcf4eb2f8ad45b27'
                        key: {
                            document_key: 'dc259a15d9b14fe2aedada63ec9f047d'
                            variable: '51547e3953212110248dddeeff7b126b'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'bc12ec2975104c25a4eeb01cb4751643'
                        key: {
                            document_key: 'a2ef97d768874a31801fa6c1d7b47d6a'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c2bcfcb60e8c4ba2b54e41400cc5e0b9'
                        key: {
                            document_key: 'f94f68412d8745b699a752370044092f'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c30d5c433d3d46d391a4ac6a9c91de22'
                        key: {
                            document_key: '7729149e6c6548f99d604426d632780b'
                            variable: '6f2a59a4e7133300b5646ea8c2f6a975'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c6dd15ce7eeb42dfaab807446172091e'
                        key: {
                            document_key: '207f334614ef4b988a038ed5b57993fa'
                            variable: 'ad351a4e53a0220002c6435723dc34f0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd679835dc3a54415a0ee06c521556463'
                        key: {
                            document_key: 'a2ef97d768874a31801fa6c1d7b47d6a'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd80de7064c414d799c2790e515504ab1'
                        key: {
                            document_key: '24909d6614724e338c7d6d49d85cd276'
                            variable: 'e216835dffdf3210f972ffffffffff53'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd9f652e8e456471bb8195ee922ccd6a9'
                        key: {
                            document_key: 'f94f68412d8745b699a752370044092f'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'da0316304a7d4341b779995b30ce323d'
                        key: {
                            document_key: '1f5d56f40b3d4ef5aad0c7649206dda3'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f34f7da3ab8c40a6bfa7dde110c41b34'
                        key: {
                            document_key: 'f94f68412d8745b699a752370044092f'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f6d0e73f9e4f4c45b722bd5554b9b6eb'
                        key: {
                            document_key: '1f5d56f40b3d4ef5aad0c7649206dda3'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                ]
            }
        }
    }
}
