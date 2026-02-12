'use client';

import { useState } from 'react';

/**
 * STRATEGY PATTERN
 * 
 * Defines family of algorithms, encapsulates each, makes them interchangeable
 * Different payment strategies, shipping strategies
 * 
 * Use Cases:
 * - Payment processing (Credit, PayPal, Crypto)
 * - Shipping methods (Standard, Express, Overnight)
 * - Pricing strategies (Regular, Sale, Bulk)
 * 
 * Benefits:
 * - Runtime algorithm selection
 * - Open/closed principle
 * - Eliminates conditional statements
 */

interface PaymentStrategy {
  getName(): string;
  process(amount: number): Promise<{ success: boolean; transaction: string }>;
  validate(): boolean;
  getIcon(): string;
}

class CreditCardPayment implements PaymentStrategy {
  constructor(
    private cardNumber: string,
    private cvv: string
  ) {}
  
  getName() { return 'Credit Card'; }
  getIcon() { return 'CARD'; }
  
  validate(): boolean {
    return this.cardNumber.length === 16 && this.cvv.length === 3;
  }
  
  async process(amount: number) {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return {
      success: true,
      transaction: `CC-${Date.now()}`
    };
  }
}

class PayPalPayment implements PaymentStrategy {
  constructor(private email: string) {}
  
  getName() { return 'PayPal'; }
  getIcon() { return 'PP'; }
  
  validate(): boolean {
    return this.email.includes('@');
  }
  
  async process(amount: number) {
    await new Promise(resolve => setTimeout(resolve, 800));
    return {
      success: true,
      transaction: `PP-${Date.now()}`
    };
  }
}

class CryptoPayment implements PaymentStrategy {
  constructor(private wallet: string) {}
  
  getName() { return 'Cryptocurrency'; }
  getIcon() { return 'CRYPTO'; }
  
  validate(): boolean {
    return this.wallet.startsWith('0x') && this.wallet.length === 42;
  }
  
  async process(amount: number) {
    await new Promise(resolve => setTimeout(resolve, 2000));
    return {
      success: true,
      transaction: `CRYPTO-${Date.now()}`
    };
  }
}

interface ShippingStrategy {
  getName(): string;
  calculateCost(weight: number): number;
  getEstimatedDays(): number;
}

class StandardShipping implements ShippingStrategy {
  getName() { return 'Standard Shipping'; }
  calculateCost(weight: number) { return weight * 2; }
  getEstimatedDays() { return 7; }
}

class ExpressShipping implements ShippingStrategy {
  getName() { return 'Express Shipping'; }
  calculateCost(weight: number) { return weight * 5; }
  getEstimatedDays() { return 2; }
}

class OvernightShipping implements ShippingStrategy {
  getName() { return 'Overnight Shipping'; }
  calculateCost(weight: number) { return weight * 10; }
  getEstimatedDays() { return 1; }
}

class CheckoutProcessor {
  constructor(
    private paymentStrategy: PaymentStrategy,
    private shippingStrategy: ShippingStrategy
  ) {}
  
  setPaymentStrategy(strategy: PaymentStrategy) {
    this.paymentStrategy = strategy;
  }
  
  setShippingStrategy(strategy: ShippingStrategy) {
    this.shippingStrategy = strategy;
  }
  
  async processOrder(amount: number, weight: number) {
    const shippingCost = this.shippingStrategy.calculateCost(weight);
    const total = amount + shippingCost;
    
    if (!this.paymentStrategy.validate()) {
      throw new Error('Invalid payment method');
    }
    
    const result = await this.paymentStrategy.process(total);
    
    return {
      ...result,
      shippingMethod: this.shippingStrategy.getName(),
      shippingCost,
      estimatedDays: this.shippingStrategy.getEstimatedDays(),
      total
    };
  }
}

export default function EcommerceStrategy() {
  const [products] = useState([
    { id: '1', name: 'Laptop', price: 999, weight: 3 },
    { id: '2', name: 'Headphones', price: 199, weight: 0.5 },
    { id: '3', name: 'Keyboard', price: 149, weight: 1 },
  ]);
  
  const [cart, setCart] = useState<typeof products>([]);
  const [paymentMethod, setPaymentMethod] = useState<'credit' | 'paypal' | 'crypto'>('credit');
  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express' | 'overnight'>('standard');
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState<string>('');
  
  const getPaymentStrategy = (): PaymentStrategy => {
    switch (paymentMethod) {
      case 'credit': return new CreditCardPayment('1234567890123456', '123');
      case 'paypal': return new PayPalPayment('user@example.com');
      case 'crypto': return new CryptoPayment('0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb');
    }
  };
  
  const getShippingStrategy = (): ShippingStrategy => {
    switch (shippingMethod) {
      case 'standard': return new StandardShipping();
      case 'express': return new ExpressShipping();
      case 'overnight': return new OvernightShipping();
    }
  };
  
  const handleCheckout = async () => {
    if (cart.length === 0) return;
    
    setProcessing(true);
    setResult('');
    
    try {
      const processor = new CheckoutProcessor(getPaymentStrategy(), getShippingStrategy());
      const total = cart.reduce((sum, p) => sum + p.price, 0);
      const weight = cart.reduce((sum, p) => sum + p.weight, 0);
      
      const orderResult = await processor.processOrder(total, weight);
      
      setResult(`Order successful! Transaction: ${orderResult.transaction}, Shipping: ${orderResult.shippingMethod}, Total: $${orderResult.total.toFixed(2)}`);
      setCart([]);
    } catch (error) {
      setResult(`Order failed: ${error}`);
    } finally {
      setProcessing(false);
    }
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 to-purple-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">E-commerce - Strategy Pattern</h1>
          <p className="text-gray-600 mb-4">
            Interchangeable algorithms for payments and shipping
          </p>
          <div className="p-4 bg-violet-50 rounded-lg">
            <strong>Pattern:</strong> Different strategies for payment processing and shipping calculation
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
              <h2 className="text-2xl font-bold mb-4">Products</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {products.map(product => (
                  <div key={product.id} className="border-2 border-gray-200 rounded-lg p-4">
                    <h3 className="font-bold text-lg">{product.name}</h3>
                    <p className="text-gray-600 text-sm">{product.weight}kg</p>
                    <p className="text-2xl font-bold text-violet-600 my-2">${product.price}</p>
                    <button
                      onClick={() => setCart([...cart, product])}
                      className="w-full px-4 py-2 bg-violet-600 text-white rounded-lg hover:bg-violet-700 transition"
                    >
                      Add to Cart
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold mb-4">Cart ({cart.length})</h2>
              
              {cart.length > 0 && (
                <div className="space-y-2 mb-4">
                  {cart.map((item, idx) => (
                    <div key={idx} className="p-2 bg-gray-50 rounded text-sm">
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-gray-600">${item.price}</p>
                    </div>
                  ))}
                </div>
              )}
              
              <div className="border-t pt-4 space-y-4">
                <div>
                  <label className="block font-semibold mb-2 text-sm">Payment Strategy</label>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value as any)}
                    className="w-full p-2 border rounded-lg"
                  >
                    <option value="credit">Credit Card</option>
                    <option value="paypal">PayPal</option>
                    <option value="crypto">Cryptocurrency</option>
                  </select>
                </div>
                
                <div>
                  <label className="block font-semibold mb-2 text-sm">Shipping Strategy</label>
                  <select
                    value={shippingMethod}
                    onChange={(e) => setShippingMethod(e.target.value as any)}
                    className="w-full p-2 border rounded-lg"
                  >
                    <option value="standard">Standard (7 days)</option>
                    <option value="express">Express (2 days)</option>
                    <option value="overnight">Overnight (1 day)</option>
                  </select>
                </div>
                
                <button
                  onClick={handleCheckout}
                  disabled={cart.length === 0 || processing}
                  className="w-full px-6 py-3 bg-violet-600 text-white rounded-lg hover:bg-violet-700 transition font-semibold disabled:opacity-50"
                >
                  {processing ? 'Processing...' : 'Checkout'}
                </button>
                
                {result && (
                  <div className={`p-3 rounded-lg text-sm ${result.includes('successful') ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
                    {result}
                  </div>
                )}
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="font-bold mb-3">Strategy Benefits</h3>
              <ul className="text-sm space-y-2 text-gray-700">
                <li>- Swap payment methods at runtime</li>
                <li>- Add new strategies without modifying code</li>
                <li>- Each strategy is independent</li>
                <li>- Follows Open/Closed principle</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
