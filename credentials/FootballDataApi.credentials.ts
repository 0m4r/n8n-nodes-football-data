import type { ICredentialType, INodeProperties } from 'n8n-workflow';

export class FootballDataApi implements ICredentialType {
  name = 'footballDataApi';
  // "org" is intentionally lowercase to mirror the football-data.org domain.
  // eslint-disable-next-line n8n-nodes-base/cred-class-field-display-name-miscased
  displayName = 'Football-Data-org API';
  documentationUrl = 'https://www.football-data.org/documentation/api';
  properties: INodeProperties[] = [
    {
      displayName: 'API Key',
      name: 'apiKey',
      type: 'string',
      typeOptions: {
        password: true,
      },
      default: '',
      required: true,
      description: 'API key sent as X-Auth-Token header',
    },
  ];
}
