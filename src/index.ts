import { WorkflowOrchestrator } from './WorkflowOrchestrator';

const orchestrator = new WorkflowOrchestrator();
orchestrator.runWorkflow().catch(err => console.error(err));
