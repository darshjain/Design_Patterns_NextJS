'use client';

import React, { useState } from 'react';

/**
 * FACTORY PATTERN
 * 
 * Creates objects without specifying exact class
 * Dynamic product instantiation based on type
 * 
 * Use Cases:
 * - Product catalog with different types
 * - Component libraries
 * - Plugin systems
 * 
 * Benefits:
 * - Loose coupling between creation and usage
 * - Easy to add new product types
 * - Centralized object creation logic
 */

interface Product {
  id: string;
  name: string;
  price: number;
  type: string;
  getDetails(): string;
  render(): React.ReactElement;
}

class DigitalProduct implements Product {
  id = Date.now().toString() + Math.random();
  
  constructor(
    public name: string,
    public price: number,
    public type = 'digital'
  ) {}
  
  getDetails(): string {
    return `${this.name} - Digital Download - $${this.price}`;
  }
  
  render(): React.ReactElement {
    return (
      <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
        <span className="text-xs font-semibold text-blue-600 bg-blue-100 px-2 py-1 rounded">
          DIGITAL
        </span>
        <h3 className="font-bold text-lg mt-2">{this.name}</h3>
        <p className="text-gray-600 text-sm">Instant download</p>
        <p className="text-2xl font-bold text-blue-600 mt-2">${this.price}</p>
      </div>
    );
  }
}

class PhysicalProduct implements Product {
  id = Date.now().toString() + Math.random();
  
  constructor(
    public name: string,
    public price: number,
    public type = 'physical'
  ) {}
  
  getDetails(): string {
    return `${this.name} - Physical Item + Shipping - $${this.price}`;
  }
  
  render(): React.ReactElement {
    return (
      <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4">
        <span className="text-xs font-semibold text-green-600 bg-green-100 px-2 py-1 rounded">
          PHYSICAL
        </span>
        <h3 className="font-bold text-lg mt-2">{this.name}</h3>
        <p className="text-gray-600 text-sm">Shipped to your door</p>
        <p className="text-2xl font-bold text-green-600 mt-2">${this.price}</p>
      </div>
    );
  }
}

class SubscriptionProduct implements Product {
  id = Date.now().toString() + Math.random();
  
  constructor(
    public name: string,
    public price: number,
    public type = 'subscription'
  ) {}
  
  getDetails(): string {
    return `${this.name} - Monthly Subscription - $${this.price}/mo`;
  }
  
  render(): React.ReactElement {
    return (
      <div className="bg-purple-50 border-2 border-purple-200 rounded-lg p-4">
        <span className="text-xs font-semibold text-purple-600 bg-purple-100 px-2 py-1 rounded">
          SUBSCRIPTION
        </span>
        <h3 className="font-bold text-lg mt-2">{this.name}</h3>
        <p className="text-gray-600 text-sm">Billed monthly</p>
        <p className="text-2xl font-bold text-purple-600 mt-2">${this.price}/mo</p>
      </div>
    );
  }
}

class ProductFactory {
  createProduct(type: 'digital' | 'physical' | 'subscription', name: string, price: number): Product {
    switch (type) {
      case 'digital':
        return new DigitalProduct(name, price);
      case 'physical':
        return new PhysicalProduct(name, price);
      case 'subscription':
        return new SubscriptionProduct(name, price);
      default:
        throw new Error(`Unknown product type: ${type}`);
    }
  }
  
  createFromTemplate(template: 'ebook' | 'laptop' | 'streaming'): Product {
    switch (template) {
      case 'ebook':
        return new DigitalProduct('E-Book Collection', 29.99);
      case 'laptop':
        return new PhysicalProduct('Laptop Pro', 1299.99);
      case 'streaming':
        return new SubscriptionProduct('Premium Streaming', 14.99);
      default:
        throw new Error(`Unknown template: ${template}`);
    }
  }
}

export default function EcommerceFactory() {
  const [factory] = useState(() => new ProductFactory());
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<Product[]>([]);
  
  const addProduct = (type: 'digital' | 'physical' | 'subscription') => {
    const names = {
      digital: ['eBook', 'Software', 'Music Album', 'Video Course'],
      physical: ['Laptop', 'Phone', 'Headphones', 'Keyboard'],
      subscription: ['Streaming', 'Cloud Storage', 'VPN Service', 'Newsletter']
    };
    
    const name = names[type][Math.floor(Math.random() * names[type].length)];
    const price = Math.floor(Math.random() * 500) + 10;
    
    const product = factory.createProduct(type, name, price);
    setProducts([...products, product]);
  };
  
  const addTemplate = (template: 'ebook' | 'laptop' | 'streaming') => {
    const product = factory.createFromTemplate(template);
    setProducts([...products, product]);
  };
  
  const addToCart = (product: Product) => {
    setCart([...cart, product]);
  };
  
  const getCartTotal = () => {
    return cart.reduce((sum, p) => sum + p.price, 0).toFixed(2);
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-blue-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">E-commerce - Factory Pattern</h1>
          <p className="text-gray-600 mb-4">
            Dynamic product creation without specifying exact classes
          </p>
          <div className="p-4 bg-cyan-50 rounded-lg">
            <strong>Pattern:</strong> Factory creates different product types (Digital, Physical, Subscription)
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-4">Product Factory</h2>
              
              <div className="grid grid-cols-3 gap-3 mb-4">
                <button
                  onClick={() => addProduct('digital')}
                  className="px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold"
                >
                  + Digital
                </button>
                <button
                  onClick={() => addProduct('physical')}
                  className="px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold"
                >
                  + Physical
                </button>
                <button
                  onClick={() => addProduct('subscription')}
                  className="px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition font-semibold"
                >
                  + Subscription
                </button>
              </div>
              
              <div className="border-t pt-4">
                <h3 className="font-bold mb-3">Quick Templates</h3>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    onClick={() => addTemplate('ebook')}
                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition text-sm"
                  >
                    E-Book $29.99
                  </button>
                  <button
                    onClick={() => addTemplate('laptop')}
                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition text-sm"
                  >
                    Laptop $1299.99
                  </button>
                  <button
                    onClick={() => addTemplate('streaming')}
                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition text-sm"
                  >
                    Streaming $14.99
                  </button>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-4">Product Catalog</h2>
              
              {products.length === 0 ? (
                <p className="text-center text-gray-500 py-8">Create products using factory above</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {products.map(product => (
                    <div key={product.id}>
                      {product.render()}
                      <button
                        onClick={() => addToCart(product)}
                        className="w-full mt-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition font-semibold"
                      >
                        Add to Cart
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-8">
              <h2 className="text-2xl font-bold mb-4">Shopping Cart</h2>
              
              {cart.length === 0 ? (
                <p className="text-center text-gray-500 py-6">Cart is empty</p>
              ) : (
                <>
                  <div className="space-y-2 mb-4 max-h-64 overflow-y-auto">
                    {cart.map((product, idx) => (
                      <div key={idx} className="p-3 bg-gray-50 rounded-lg">
                        <p className="font-semibold text-sm">{product.name}</p>
                        <p className="text-xs text-gray-600">{product.type}</p>
                        <p className="text-lg font-bold text-gray-900">${product.price}</p>
                      </div>
                    ))}
                  </div>
                  
                  <div className="border-t pt-4">
                    <div className="flex justify-between items-center mb-4">
                      <span className="font-bold text-lg">Total:</span>
                      <span className="text-2xl font-bold text-gray-900">${getCartTotal()}</span>
                    </div>
                    <button className="w-full px-6 py-3 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition font-semibold">
                      Checkout
                    </button>
                  </div>
                </>
              )}
            </div>
            
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="font-bold mb-3">Factory Pattern</h3>
              <ul className="text-sm space-y-2 text-gray-700">
                <li>- <strong>Factory Method:</strong> createProduct(type)</li>
                <li>- <strong>Template Method:</strong> createFromTemplate()</li>
                <li>- <strong>Product Types:</strong> Digital, Physical, Subscription</li>
                <li>- <strong>Benefit:</strong> Easy to add new product types</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
