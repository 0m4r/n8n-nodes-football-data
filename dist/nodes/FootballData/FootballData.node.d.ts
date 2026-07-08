import type { IExecuteFunctions, ILoadOptionsFunctions, INodeExecutionData, INodePropertyOptions, INodeType, INodeTypeDescription } from 'n8n-workflow';
export declare class FootballData implements INodeType {
    description: INodeTypeDescription;
    methods: {
        loadOptions: {
            getAreaIdOptions(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]>;
            getCompetitionCodeOptions(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]>;
            getTeamIdOptions(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]>;
            getPersonIdOptions(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]>;
            getSeasonIdOptions(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]>;
            getMatchIdOptions(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]>;
        };
    };
    execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]>;
}
