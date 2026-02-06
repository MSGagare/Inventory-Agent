import { InventoryItem, AgentDecision, Supplier } from '../types';

export class AgentService {
    async analyzeStock(item: InventoryItem, supplier?: Supplier): Promise<AgentDecision> {
        console.log(`Agent is analyzing stock for: ${item.name}...`);

        // Simulating AI "thinking" delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        if (item.quantity <= item.reorderPoint) {
            // Simple logic mimicking the AI's decision to reorder
            const quantityNeeded = (item.reorderPoint * 2) - item.quantity;

            return {
                decision: 'reorder',
                orderQuantity: Math.ceil(quantityNeeded),
                recommendedSupplier: item.supplierId, // In a real agent, this would be dynamic
                unitPrice: item.unitCost, // Simplified
                totalCost: item.unitCost * Math.ceil(quantityNeeded),
                reasoning: `Stock (${item.quantity}) is below reorder point (${item.reorderPoint}). High reliability supplier available.`
            };
        }

        return {
            decision: 'wait',
            reasoning: `Stock (${item.quantity}) is sufficient.`
        };
    }
}
