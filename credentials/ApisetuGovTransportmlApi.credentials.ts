import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApisetuGovTransportmlApi implements ICredentialType {
        name = 'N8nDevApisetuGovTransportmlApi';

        displayName = 'Apisetu Gov Transportml API';

        icon: Icon = { light: 'file:../nodes/ApisetuGovTransportml/apisetu-gov-transportml.svg', dark: 'file:../nodes/ApisetuGovTransportml/apisetu-gov-transportml.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://apisetu.gov.in/transportml/v3',
                        required: true,
                        placeholder: 'https://apisetu.gov.in/transportml/v3',
                        description: 'The base URL of your Apisetu Gov Transportml API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-APISETU-APIKEY': '={{$credentials.apiKey}}',
                        },
                },
        };


}
