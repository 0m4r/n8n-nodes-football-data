"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FootballData = void 0;
const n8n_workflow_1 = require("n8n-workflow");
const apiRequest = async (ctx, method, url, qs = {}) => {
    const credentials = await ctx.getCredentials('footballDataApi');
    return ctx.helpers.httpRequest({
        method,
        baseURL: 'https://api.football-data.org/v4',
        url,
        qs,
        headers: { 'X-Auth-Token': credentials.apiKey },
        json: true,
    });
};
const numericId = (displayName, name, defaultValue, description) => ({
    displayName,
    name,
    type: 'options',
    typeOptions: { loadOptionsMethod: `get${name.charAt(0).toUpperCase() + name.slice(1)}Options` },
    default: '',
    required: true,
    description,
});
const dynamicOptionsDescription = 'Choose from the list, or specify an ID using an <a href="https://docs.n8n.io/code/expressions/">expression</a>';
const areaId = numericId('Area Name or ID', 'areaId', 2072, dynamicOptionsDescription);
const competitionCodeField = {
    displayName: 'Competition Name or ID',
    name: 'competitionCode',
    type: 'options',
    typeOptions: { loadOptionsMethod: 'getCompetitionCodeOptions' },
    default: '',
    required: true,
    description: 'Choose from the list, or specify an ID using an <a href="https://docs.n8n.io/code/expressions/">expression</a>',
};
const teamId = numericId('Team Name or ID', 'teamId', 65, dynamicOptionsDescription);
const personId = numericId('Person Name or ID', 'personId', 44, dynamicOptionsDescription);
const matchId = numericId('Match Name or ID', 'matchId', 330299, dynamicOptionsDescription);
const seasonId = numericId('Season Name or ID', 'seasonId', 1490, dynamicOptionsDescription);
const stringParam = (displayName, name, description, defaultValue = '') => ({
    displayName,
    name,
    type: 'string',
    default: defaultValue,
    description,
});
const numberParam = (displayName, name, description, defaultValue = 0) => ({
    displayName,
    name,
    type: 'number',
    default: defaultValue,
    description,
});
const dateFrom = stringParam('Date From', 'dateFrom', 'Optional start date in YYYY-MM-DD format');
const dateTo = stringParam('Date To', 'dateTo', 'Optional end date in YYYY-MM-DD format');
const date = stringParam('Date', 'date', 'Optional date in YYYY-MM-DD format');
const stage = stringParam('Stage', 'stage', 'Optional stage filter such as REGULAR_SEASON or GROUP_STAGE');
const group = stringParam('Group', 'group', 'Optional group filter such as GROUP_A');
const competitions = stringParam('Competitions', 'competitions', 'Optional comma-separated competition codes or IDs');
const ids = stringParam('Match IDs', 'ids', 'Optional comma-separated match IDs');
const areas = stringParam('Area Codes', 'areas', 'Optional comma-separated area codes or IDs');
const venue = {
    displayName: 'Venue',
    name: 'venue',
    type: 'options',
    options: [
        { name: 'None', value: '' },
        { name: 'Away', value: 'AWAY' },
        { name: 'Home', value: 'HOME' },
    ],
    default: '',
    description: 'Optional venue filter',
};
const status = {
    displayName: 'Status',
    name: 'status',
    type: 'options',
    options: [
        { name: 'Cancelled', value: 'CANCELLED' },
        { name: 'Finished', value: 'FINISHED' },
        { name: 'In Play', value: 'IN_PLAY' },
        { name: 'None', value: '' },
        { name: 'Paused', value: 'PAUSED' },
        { name: 'Postponed', value: 'POSTPONED' },
        { name: 'Scheduled', value: 'SCHEDULED' },
        { name: 'Suspended', value: 'SUSPENDED' },
        { name: 'Timed', value: 'TIMED' },
    ],
    default: '',
    description: 'Optional status filter',
};
const limit = numberParam('Limit', 'limit', 'Optional limit, set 0 to omit');
const offset = numberParam('Offset', 'offset', 'Optional offset, set 0 to omit');
const season = numberParam('Season', 'season', 'Optional season year, set 0 to omit');
const matchday = numberParam('Matchday', 'matchday', 'Optional matchday, set 0 to omit');
const mapOptions = (items, getName, getValue) => {
    return items
        .map((item) => ({ name: getName(item), value: getValue(item) }))
        .sort((a, b) => a.name.localeCompare(b.name));
};
class FootballData {
    constructor() {
        this.description = {
            displayName: 'Football-Data-org',
            name: 'footballData',
            icon: 'file:footballData.svg',
            group: ['transform'],
            version: 1,
            subtitle: '={{ $parameter["operation"] + ": " + $parameter["resource"] }}',
            description: 'Consume the football-data.org API',
            defaults: { name: 'Football-Data-org' },
            inputs: ['main'],
            outputs: ['main'],
            credentials: [{ name: 'footballDataApi', required: true }],
            properties: [
                {
                    displayName: 'Resource',
                    name: 'resource',
                    type: 'options',
                    noDataExpression: true,
                    options: [
                        { name: 'Area', value: 'area' },
                        { name: 'Competition', value: 'competition' },
                        { name: 'Match', value: 'match' },
                        { name: 'Person', value: 'person' },
                        { name: 'Season', value: 'season' },
                        { name: 'Team', value: 'team' },
                    ],
                    default: 'competition',
                },
                {
                    displayName: 'Operation',
                    name: 'operation',
                    type: 'options',
                    noDataExpression: true,
                    displayOptions: { show: { resource: ['area'] } },
                    options: [
                        { name: 'Get', value: 'get', action: 'Get an area' },
                        { name: 'Get Many', value: 'getMany', action: 'Get many areas' },
                    ],
                    default: 'getMany',
                },
                {
                    displayName: 'Operation',
                    name: 'operation',
                    type: 'options',
                    noDataExpression: true,
                    displayOptions: { show: { resource: ['competition'] } },
                    options: [
                        { name: 'Get', value: 'get', action: 'Get a competition' },
                        { name: 'Get Many', value: 'getMany', action: 'Get many competitions' },
                        { name: 'Get Matches', value: 'matches', action: 'Get matches for a competition' },
                        { name: 'Get Scorers', value: 'scorers', action: 'Get scorers for a competition' },
                        { name: 'Get Standings', value: 'standings', action: 'Get standings for a competition' },
                        { name: 'Get Teams', value: 'teams', action: 'Get teams for a competition' },
                    ],
                    default: 'getMany',
                },
                {
                    displayName: 'Operation',
                    name: 'operation',
                    type: 'options',
                    noDataExpression: true,
                    displayOptions: { show: { resource: ['match'] } },
                    options: [
                        { name: 'Get', value: 'get', action: 'Get a match' },
                        { name: 'Get Head2Head', value: 'head2head', action: 'Get head to head for a match' },
                        { name: 'Get Many', value: 'getMany', action: 'Get many matches' },
                    ],
                    default: 'getMany',
                },
                {
                    displayName: 'Operation',
                    name: 'operation',
                    type: 'options',
                    noDataExpression: true,
                    displayOptions: { show: { resource: ['person'] } },
                    options: [
                        { name: 'Get', value: 'get', action: 'Get a person' },
                        { name: 'Get Matches', value: 'matches', action: 'Get matches for a person' },
                    ],
                    default: 'get',
                },
                {
                    displayName: 'Operation',
                    name: 'operation',
                    type: 'options',
                    noDataExpression: true,
                    displayOptions: { show: { resource: ['season'] } },
                    options: [
                        { name: 'Get', value: 'get', action: 'Get a season' },
                    ],
                    default: 'get',
                },
                {
                    displayName: 'Operation',
                    name: 'operation',
                    type: 'options',
                    noDataExpression: true,
                    displayOptions: { show: { resource: ['team'] } },
                    options: [
                        { name: 'Get', value: 'get', action: 'Get a team' },
                        { name: 'Get Many', value: 'getMany', action: 'Get many teams' },
                        { name: 'Get Matches', value: 'matches', action: 'Get matches for a team' },
                    ],
                    default: 'get',
                },
                { ...areaId, displayOptions: { show: { resource: ['area'], operation: ['get'] } } },
                { ...competitionCodeField, displayOptions: { show: { resource: ['competition'], operation: ['get', 'matches', 'scorers', 'standings', 'teams'] } } },
                { ...matchId, displayOptions: { show: { resource: ['match'], operation: ['get', 'head2head'] } } },
                { ...personId, displayOptions: { show: { resource: ['person'], operation: ['get', 'matches'] } } },
                { ...seasonId, displayOptions: { show: { resource: ['season'], operation: ['get'] } } },
                { ...teamId, displayOptions: { show: { resource: ['team'], operation: ['get', 'matches'] } } },
                { ...areas, displayOptions: { show: { resource: ['competition'], operation: ['getMany'] } } },
                { ...dateFrom, displayOptions: { show: { resource: ['competition', 'match', 'person', 'team'], operation: ['matches', 'getMany', 'head2head'] } } },
                { ...dateTo, displayOptions: { show: { resource: ['competition', 'match', 'person', 'team'], operation: ['matches', 'getMany', 'head2head'] } } },
                { ...date, displayOptions: { show: { resource: ['competition'], operation: ['standings'] } } },
                { ...stage, displayOptions: { show: { resource: ['competition'], operation: ['matches'] } } },
                { ...group, displayOptions: { show: { resource: ['competition'], operation: ['matches'] } } },
                { ...competitions, displayOptions: { show: { resource: ['match', 'person', 'team'], operation: ['getMany', 'matches', 'head2head'] } } },
                { ...ids, displayOptions: { show: { resource: ['match'], operation: ['getMany'] } } },
                { ...venue, displayOptions: { show: { resource: ['team'], operation: ['matches'] } } },
                { ...status, displayOptions: { show: { resource: ['competition', 'match', 'person', 'team'], operation: ['matches', 'getMany'] } } },
                { ...limit, displayOptions: { show: { resource: ['competition', 'match', 'person', 'team'], operation: ['scorers', 'matches', 'getMany', 'head2head'] } } },
                { ...offset, displayOptions: { show: { resource: ['person', 'team'], operation: ['matches', 'getMany'] } } },
                { ...season, displayOptions: { show: { resource: ['competition', 'team'], operation: ['matches', 'scorers', 'standings', 'teams'] } } },
                { ...matchday, displayOptions: { show: { resource: ['competition'], operation: ['matches', 'standings'] } } },
            ],
        };
        this.methods = {
            loadOptions: {
                async getAreaIdOptions() {
                    var _a;
                    const response = await apiRequest(this, 'GET', '/areas');
                    const areasData = ((_a = response.areas) !== null && _a !== void 0 ? _a : response);
                    return mapOptions(areasData, (a) => { var _a; return `${String(a.name)} (${String((_a = a.countryCode) !== null && _a !== void 0 ? _a : a.id)})`; }, (a) => Number(a.id));
                },
                async getCompetitionCodeOptions() {
                    var _a;
                    const response = await apiRequest(this, 'GET', '/competitions');
                    const competitionsData = ((_a = response.competitions) !== null && _a !== void 0 ? _a : response);
                    return mapOptions(competitionsData, (c) => { var _a; return `${String(c.name)} (${String((_a = c.code) !== null && _a !== void 0 ? _a : c.id)})`; }, (c) => { var _a; return String((_a = c.code) !== null && _a !== void 0 ? _a : c.id); });
                },
                async getTeamIdOptions() {
                    var _a;
                    const response = await apiRequest(this, 'GET', '/teams', { limit: 500 });
                    const teamsData = ((_a = response.teams) !== null && _a !== void 0 ? _a : response);
                    return mapOptions(teamsData, (t) => `${String(t.name)}${t.shortName ? ` (${String(t.shortName)})` : ''}`, (t) => Number(t.id));
                },
                async getPersonIdOptions() {
                    var _a, _b;
                    const competitionCode = this.getNodeParameter('competitionCode', '');
                    if (competitionCode) {
                        const response = await apiRequest(this, 'GET', `/competitions/${competitionCode}/teams`);
                        const teamsData = ((_a = response.teams) !== null && _a !== void 0 ? _a : []);
                        const people = [];
                        for (const team of teamsData) {
                            const squad = ((_b = team.squad) !== null && _b !== void 0 ? _b : []);
                            people.push(...squad);
                        }
                        const unique = Array.from(new Map(people.filter((p) => p.id).map((p) => [Number(p.id), p])).values());
                        if (unique.length)
                            return mapOptions(unique, (p) => `${String(p.name)}${p.position ? ` - ${String(p.position)}` : ''}`, (p) => Number(p.id));
                    }
                    return [{ name: 'Enter Person ID Manually or Select a Competition First', value: '' }];
                },
                async getSeasonIdOptions() {
                    var _a, _b;
                    const response = await apiRequest(this, 'GET', '/competitions');
                    const competitionsData = ((_a = response.competitions) !== null && _a !== void 0 ? _a : []);
                    const seasonsData = [];
                    for (const competition of competitionsData) {
                        const seasons = ((_b = competition.seasons) !== null && _b !== void 0 ? _b : []);
                        for (const s of seasons) {
                            seasonsData.push({ ...s, competitionName: competition.name });
                        }
                    }
                    const unique = Array.from(new Map(seasonsData.filter((s) => s.id).map((s) => [Number(s.id), s])).values());
                    return mapOptions(unique, (s) => { var _a, _b, _c; return `${String((_a = s.competitionName) !== null && _a !== void 0 ? _a : 'Competition')} - ${String((_b = s.startDate) !== null && _b !== void 0 ? _b : '')} to ${String((_c = s.endDate) !== null && _c !== void 0 ? _c : '')}`.trim(); }, (s) => Number(s.id));
                },
                async getMatchIdOptions() {
                    var _a;
                    const competitionCode = this.getNodeParameter('competitionCode', '');
                    const team = this.getNodeParameter('teamId', '');
                    let response;
                    if (competitionCode)
                        response = await apiRequest(this, 'GET', `/competitions/${competitionCode}/matches`, { limit: 100 });
                    else if (team)
                        response = await apiRequest(this, 'GET', `/teams/${team}/matches`, { limit: 100 });
                    else
                        response = await apiRequest(this, 'GET', '/matches', { limit: 100 });
                    const matches = ((_a = response.matches) !== null && _a !== void 0 ? _a : response);
                    return mapOptions(matches, (m) => { var _a, _b, _c, _d, _e; return `${String((_b = (_a = m.homeTeam) === null || _a === void 0 ? void 0 : _a.name) !== null && _b !== void 0 ? _b : 'Home')} vs ${String((_d = (_c = m.awayTeam) === null || _c === void 0 ? void 0 : _c.name) !== null && _d !== void 0 ? _d : 'Away')} - ${String((_e = m.utcDate) !== null && _e !== void 0 ? _e : m.id)}`; }, (m) => Number(m.id));
                },
            },
        };
    }
    async execute() {
        const items = this.getInputData();
        const returnData = [];
        for (let i = 0; i < items.length; i++) {
            try {
                const resource = this.getNodeParameter('resource', i);
                const operation = this.getNodeParameter('operation', i);
                const qs = {};
                let url = '';
                const addOptional = (name, emptyValue = '') => {
                    const value = this.getNodeParameter(name, i, emptyValue);
                    if (value !== '' && value !== 0)
                        qs[name] = value;
                };
                if (resource === 'area') {
                    if (operation === 'getMany')
                        url = '/areas';
                    if (operation === 'get')
                        url = `/areas/${this.getNodeParameter('areaId', i)}`;
                }
                if (resource === 'competition') {
                    if (operation === 'getMany') {
                        url = '/competitions';
                        addOptional('areas');
                    }
                    if (operation === 'get')
                        url = `/competitions/${this.getNodeParameter('competitionCode', i)}`;
                    if (operation === 'matches') {
                        url = `/competitions/${this.getNodeParameter('competitionCode', i)}/matches`;
                        ['dateFrom', 'dateTo', 'stage', 'status', 'matchday', 'group', 'season'].forEach((p) => addOptional(p, 0));
                    }
                    if (operation === 'standings') {
                        url = `/competitions/${this.getNodeParameter('competitionCode', i)}/standings`;
                        ['matchday', 'season'].forEach((p) => addOptional(p, 0));
                        addOptional('date');
                    }
                    if (operation === 'teams') {
                        url = `/competitions/${this.getNodeParameter('competitionCode', i)}/teams`;
                        addOptional('season', 0);
                    }
                    if (operation === 'scorers') {
                        url = `/competitions/${this.getNodeParameter('competitionCode', i)}/scorers`;
                        ['limit', 'season'].forEach((p) => addOptional(p, 0));
                    }
                }
                if (resource === 'match') {
                    if (operation === 'getMany') {
                        url = '/matches';
                        ['competitions', 'ids', 'dateFrom', 'dateTo', 'status'].forEach((p) => addOptional(p));
                    }
                    if (operation === 'get')
                        url = `/matches/${this.getNodeParameter('matchId', i)}`;
                    if (operation === 'head2head') {
                        url = `/matches/${this.getNodeParameter('matchId', i)}/head2head`;
                        ['limit'].forEach((p) => addOptional(p, 0));
                        ['dateFrom', 'dateTo', 'competitions'].forEach((p) => addOptional(p));
                    }
                }
                if (resource === 'person') {
                    if (operation === 'get')
                        url = `/persons/${this.getNodeParameter('personId', i)}`;
                    if (operation === 'matches') {
                        url = `/persons/${this.getNodeParameter('personId', i)}/matches`;
                        ['dateFrom', 'dateTo', 'status', 'competitions'].forEach((p) => addOptional(p));
                        ['limit', 'offset'].forEach((p) => addOptional(p, 0));
                    }
                }
                if (resource === 'season') {
                    if (operation === 'get')
                        url = `/seasons/${this.getNodeParameter('seasonId', i)}`;
                }
                if (resource === 'team') {
                    if (operation === 'getMany') {
                        url = '/teams';
                        ['limit', 'offset'].forEach((p) => addOptional(p, 0));
                    }
                    if (operation === 'get')
                        url = `/teams/${this.getNodeParameter('teamId', i)}`;
                    if (operation === 'matches') {
                        url = `/teams/${this.getNodeParameter('teamId', i)}/matches`;
                        ['dateFrom', 'dateTo', 'competitions', 'status', 'venue'].forEach((p) => addOptional(p));
                        ['season', 'limit', 'offset'].forEach((p) => addOptional(p, 0));
                    }
                }
                const response = await apiRequest(this, 'GET', url, qs);
                returnData.push({ json: response, pairedItem: { item: i } });
            }
            catch (error) {
                if (this.continueOnFail()) {
                    returnData.push({ json: { error: error.message }, pairedItem: { item: i } });
                    continue;
                }
                throw new n8n_workflow_1.NodeApiError(this.getNode(), error, { itemIndex: i });
            }
        }
        return [returnData];
    }
}
exports.FootballData = FootballData;
//# sourceMappingURL=FootballData.node.js.map