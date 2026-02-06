import { InventoryItem, Supplier } from '../types';

export class InventoryService {
    private inventory: InventoryItem[] = [
        {
            id: "PROD001",
            name: "Wireless Headphones",
            quantity: 8,
            reorderPoint: 15,
            dailySales: 2.5,
            supplierId: "SUP001",
            unitCost: 45.00,
            leadTime: 7
        },
        {
            id: "PROD002",
            name: "Phone Charger",
            quantity: 25,
            reorderPoint: 20,
            dailySales: 1.2,
            supplierId: "SUP002",
            unitCost: 12.50,
            leadTime: 3
        }
    ];

    private suppliers: Supplier[] = [
        {
            supplierId: "SUP001",
            name: "TechWholesale Inc",
            email: "orders@techwholesale.com",
            contactName: "John Smith",
            walletAddress: "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb6",
            paymentTerms: "Net 30",
            reliabilityScore: 9.2,
            averageDeliveryTime: 5
        },
        {
            supplierId: "SUP002",
            name: "MobileSupply Co",
            email: "sales@mobilesupply.com",
            contactName: "Sarah Johnson",
            walletAddress: "0x8ba1f109551bD432803012645Hac136c82C3e8C9",
            paymentTerms: "Net 15",
            reliabilityScore: 8.7,
            averageDeliveryTime: 3
        }
    ];

    async checkStockLevels(): Promise<InventoryItem[]> {
        console.log("Checking stock levels...");
        const lowStockItems = this.inventory.filter(item => item.quantity <= item.reorderPoint);
        return lowStockItems;
    }

    async getSupplier(supplierId: string): Promise<Supplier | undefined> {
        return this.suppliers.find(s => s.supplierId === supplierId);
    }

    async updateInventory(itemId: string, quantityToAdd: number): Promise<void> {
        const item = this.inventory.find(i => i.id === itemId);
        if (item) {
            item.quantity += quantityToAdd;
            console.log(`Inventory updated for ${item.name}. New quantity: ${item.quantity}`);
        }
    }
}
