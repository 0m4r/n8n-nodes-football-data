"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FootballDataApi = void 0;
class FootballDataApi {
    constructor() {
        this.name = 'footballDataApi';
        this.displayName = 'Football-Data-org API';
        this.documentationUrl = 'https://www.football-data.org/documentation/api';
        this.properties = [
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
}
exports.FootballDataApi = FootballDataApi;
//# sourceMappingURL=FootballDataApi.credentials.js.map