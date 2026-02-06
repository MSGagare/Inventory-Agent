const { v4: uuidv4 } = require('uuid');
import { InventoryService } from './services/InventoryService';
import { AgentService } from './services/AgentService';
import { PaymentService } from './services/PaymentService';
import { NotificationService } from './services/NotificationService';
import { Order } from './types';

export class WorkflowOrchestrator {
    private inventoryService: InventoryService;
    private agentService: AgentService;
    private paymentService: PaymentService;
    private notificationService: NotificationService;

    constructor() {
        this.inventoryService = new InventoryService();
        this.agentService = new AgentService();
        this.paymentService = new PaymentService();
        this.notificationService = new NotificationService();
    }

    async runWorkflow() {
        console.log("🚀 Starting Agentic Commerce Workflow...\n");

        // Step 1: Check Inventory
        const lowStockItems = await this.inventoryService.checkStockLevels();

        if (lowStockItems.length === 0) {
            console.log("✅ No items need reordering.");
            return;
        }

        console.log(`⚠️  Found ${lowStockItems.length} items with low stock.`);

        // Step 2: Iterate and Process
        for (const item of lowStockItems) {
            console.log(`\n-----------------------------------`);
            console.log(`Processing Item: ${item.name}`);

            // Step 3: Agent Analysis
            const decision = await this.agentService.analyzeStock(item);

            if (decision.decision === 'reorder' && decision.orderQuantity && decision.totalCost) {
                console.log(`🤖 Agent Decision: REORDER ${decision.orderQuantity} units.`);
                console.log(`   Reasoning: ${decision.reasoning}`);

                // Get Supplier Details
                const supplier = await this.inventoryService.getSupplier(decision.recommendedSupplier!);
                if (!supplier) {
                    console.error("❌ Supplier not found!");
                    continue;
                }

                console.log(`   Supplier: ${supplier.name} (${supplier.reliabilityScore}/10 Reliability)`);

                // Step 4: Execute Payment
                const paymentResult = await this.paymentService.processPayment(decision.totalCost, supplier.walletAddress);

                if (paymentResult.success) {
                    // Step 5: Create Order Record
                    const order: Order = {
                        orderId: uuidv4(),
                        productId: item.id,
                        productName: item.name,
                        supplierId: supplier.supplierId,
                        supplierName: supplier.name,
                        quantity: decision.orderQuantity,
                        unitPrice: decision.unitPrice!,
                        totalCost: decision.totalCost,
                        paymentAmountUSDC: paymentResult.amountUSDC,
                        transactionId: paymentResult.transactionId,
                        orderDate: new Date(),
                        status: 'paid',
                        deliveryStatus: 'pending'
                    };

                    // Step 6: Notify
                    await this.notificationService.sendOrderConfirmation(order, supplier.email);
                    await this.notificationService.sendSlackNotification(order);

                    // Step 7: Update Inventory (Mock)
                    await this.inventoryService.updateInventory(item.id, decision.orderQuantity);

                    console.log(`✅ Workflow completed for ${item.name}`);
                } else {
                    console.error("❌ Payment failed. Order cancelled.");
                }
            } else {
                console.log(`🤖 Agent Decision: WAIT. ${decision.reasoning}`);
            }
        }
        console.log(`\n-----------------------------------`);
        console.log("🏁 Workflow Execution Finished.");
    }
}
