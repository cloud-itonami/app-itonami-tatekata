<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-tatekata — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-tatekata-v1`
- **Display Name**: Tatekata Robotic Construction Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `tatekataRoboticConstructionToRepositoryAnchor` -> `gov.RepositoryAnchor`, `tatekataRoboticConstructionToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ConstructionStep` (PK: `entityId`) — A 4D construction step in the giemon factory robotic build sequence, tracking spatial coordinates, timing, and assigned robot.
- `RobotOperation` (PK: `entityId`) — A robot operation record assigning a specific robot to a construction step, tracking calibration state and execution mode.
- `DepositField` (PK: `entityId`) — A concrete-deposition material-process field tracking flow rate, pressure, and deposition quality for robotic concrete placement.
- `WeldField` (PK: `entityId`) — A weld material-process field tracking weld parameters, qualified procedures, and thermal input for robotic welding operations.
- `ThermalSimulation` (PK: `entityId`) — A 2-D finite-difference heat-conduction PDE simulation result for thermal analysis of construction materials.
- `ProcessFixture` (PK: `entityId`) — A process fixture record used to hold and position materials during robotic construction steps.
