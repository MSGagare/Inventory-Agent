import { Order } from '../types';

export class NotificationService {
    async sendOrderConfirmation(order: Order, email: string) {
        console.log(`\n[EMAIL MOCK] To: ${email}`);
        console.log(`Subject: Order Confirmation - ${order.transactionId}`);
        console.log(`Body: payment of ${order.paymentAmountUSDC} USDC sent for ${order.quantity} x ${order.productName}.\n`);
    }

    async sendSlackNotification(order: Order) {
        console.log(`\n[SLACK MOCK] 🤖 New Order Placed: ${order.productName} | ${order.totalCost} USD`);
    }
}
