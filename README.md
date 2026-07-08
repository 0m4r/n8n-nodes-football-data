# n8n-nodes-football-data

Custom n8n community node for the football-data.org v4 API with dynamic dropdowns.

## Highlights

- All documented core read resources from the football-data.org v4 quickstart
- Dynamic dropdowns for areas, competitions, teams, seasons, and matches
- Context-aware match dropdowns using competition or team data when available
- Person dropdown built from competition squads when a competition is selected

## Supported resources and operations

### Area
- Get many: `GET /v4/areas`
- Get: `GET /v4/areas/{id}`

### Competition
- Get many: `GET /v4/competitions`
- Get: `GET /v4/competitions/{code}`
- Get matches: `GET /v4/competitions/{code}/matches`
- Get standings: `GET /v4/competitions/{code}/standings`
- Get teams: `GET /v4/competitions/{code}/teams`
- Get scorers: `GET /v4/competitions/{code}/scorers`

### Match
- Get many: `GET /v4/matches`
- Get: `GET /v4/matches/{id}`
- Get head2head: `GET /v4/matches/{id}/head2head`

### Person
- Get: `GET /v4/persons/{id}`
- Get matches: `GET /v4/persons/{id}/matches`

### Season
- Get: `GET /v4/seasons/{id}`

### Team
- Get many: `GET /v4/teams`
- Get: `GET /v4/teams/{id}`
- Get matches: `GET /v4/teams/{id}/matches`

## Dynamic options

The node uses n8n `loadOptions` methods so the editor can fetch live lists for selectable parameters. n8n’s programmatic node docs describe `methods.loadOptions` as the mechanism for querying an external service and returning `{ name, value }` option lists in the GUI. Use expressions if you prefer manual IDs instead of dropdown selection.

## Install

First build the package from the project root:

```bash
npm install
npm run build
```

This compiles the TypeScript and copies the node icon into `dist/`. Then make the node available to n8n using one of the options below.

### Option A — Community node (published package)

Use this if the package is published to npm. On a self-hosted n8n instance:

1. Open n8n and go to **Settings → Community nodes**.
2. Click **Install**.
3. Enter the package name `n8n-nodes-football-data` and confirm.
4. n8n installs the node; no manual restart is needed.

> Installing community nodes from the GUI is only available on self-hosted n8n (and on verified nodes in n8n Cloud). It also requires `N8N_COMMUNITY_PACKAGES_ENABLED=true`, which is the default.

### Option B — Private / local node (this repo, unpublished)

Use this to load your locally built copy without publishing to npm. This links the package into n8n's custom-extensions directory (`~/.n8n/custom`).

```bash
# 1. From this project's root, register a global link to the built package
npm link

# 2. Create the n8n custom directory and link the package into it
mkdir -p ~/.n8n/custom
cd ~/.n8n/custom
npm init -y            # only needed the first time, to create a package.json
npm link n8n-nodes-football-data

# 3. Restart n8n so it picks up the new node
n8n start
```

Alternatively, point n8n at any directory containing the built package with the `N8N_CUSTOM_EXTENSIONS` environment variable:

```bash
export N8N_CUSTOM_EXTENSIONS="/path/to/n8n-nodes-football-data"
n8n start
```

After a rebuild (`npm run build`), restart n8n again to load the changes.

### Configure credentials

Once the node is loaded:

1. In a workflow, add the **Football-Data-org** node.
2. Create a new **Football-Data-org API** credential and paste your API key (from <https://www.football-data.org/client/register>). The key is sent as the `X-Auth-Token` header.
3. Select a resource and operation, and use the dynamic dropdowns or expressions to fill in parameters.
