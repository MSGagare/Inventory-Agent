export interface InventoryItem {
    id: string;
    name: string;
    quantity: number;
    reorderPoint: number;
    dailySales: number;
    supplierId: string;
    unitCost: number;
    leadTime: number;
}

export interface Supplier {
    supplierId: string;
    name: string;
    email: string;
    contactName: string;
    walletAddress: string;
    paymentTerms: string;
    reliabilityScore: number;
    averageDeliveryTime: number;
}

export interface AgentDecision {
    decision: 'reorder' | 'wait';
    orderQuantity?: number;
    recommendedSupplier?: string;
    unitPrice?: number;
    totalCost?: number;
    reasoning: string;
}

export interface Order {
    orderId: string;
    productId: string;
    productName: string;
    supplierId: string;
    supplierName: string;
    quantity: number;
    unitPrice: number;
    totalCost: number;
    paymentAmountUSDC: number;
    transactionId: string;
    orderDate: Date;
    status: 'paid' | 'pending' | 'failed';
    deliveryStatus: 'pending' | 'shipped' | 'delivered';
}
