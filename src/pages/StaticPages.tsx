import React from "react";
import { useRoute } from "wouter";

export function CustomerCare() {
  return (
    <div className="min-h-screen bg-white text-black font-sans pb-24">
      <div className="bg-neutral-50 border-b border-neutral-200 py-16 px-4 text-center space-y-3">
        <span className="text-[10px] tracking-[0.3em] uppercase text-neutral-500 font-medium">Assistance</span>
        <h1 className="font-serif text-3xl sm:text-4xl text-neutral-900 tracking-wide">Customer Care</h1>
        <p className="text-xs text-neutral-600 max-w-md mx-auto tracking-wider">
          Dedicated concierge support for all your luxury inquiries.
        </p>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-8 text-xs text-neutral-700 leading-relaxed font-sans">
        <div className="space-y-3">
          <h3 className="font-serif text-xl text-black">Concierge Contact</h3>
          <p>
            Our client services team is available Monday through Saturday from 10:00 AM to 6:00 PM (PKT) to assist with sizing consultations, order tracking, and bespoke requests.
          </p>
          <p>
            Email: <strong className="text-black">care@effatcollection.com</strong><br />
            WhatsApp Concierge: <strong className="text-black">+92 300 1234567</strong>
          </p>
        </div>

        <div className="space-y-3 pt-6 border-t border-neutral-200">
          <h3 className="font-serif text-xl text-black">Bespoke & Tailoring Inquiries</h3>
          <p>
            For stitched orders, our master tailors ensure immaculate custom fits according to your precise measurements. You may submit custom sizing notes during checkout or via our WhatsApp concierge.
          </p>
        </div>
      </div>
    </div>
  );
}

export function ShippingPolicy() {
  return (
    <div className="min-h-screen bg-white text-black font-sans pb-24">
      <div className="bg-neutral-50 border-b border-neutral-200 py-16 px-4 text-center space-y-3">
        <span className="text-[10px] tracking-[0.3em] uppercase text-neutral-500 font-medium">Logistics</span>
        <h1 className="font-serif text-3xl sm:text-4xl text-neutral-900 tracking-wide">Shipping Policy</h1>
        <p className="text-xs text-neutral-600 max-w-md mx-auto tracking-wider">
          Immaculate packaging and secure worldwide & domestic dispatch.
        </p>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-8 text-xs text-neutral-700 leading-relaxed font-sans">
        <div className="space-y-3">
          <h3 className="font-serif text-xl text-black">Domestic Delivery (Pakistan)</h3>
          <p>
            We offer complimentary standard shipping across Pakistan for all orders. Unstitched orders are dispatched within 3-5 working days, while luxury stitched formals require 7-10 working days for bespoke tailoring and quality inspection.
          </p>
        </div>

        <div className="space-y-3 pt-6 border-t border-neutral-200">
          <h3 className="font-serif text-xl text-black">International Shipping</h3>
          <p>
            Effat Collection ships worldwide via priority courier services (DHL/FedEx). International shipping rates are calculated at checkout based on destination and package weight.
          </p>
        </div>
      </div>
    </div>
  );
}

export function AboutUs() {
  return (
    <div className="min-h-screen bg-white text-black font-sans pb-24">
      <div className="bg-neutral-50 border-b border-neutral-200 py-16 px-4 text-center space-y-3">
        <span className="text-[10px] tracking-[0.3em] uppercase text-neutral-500 font-medium">The Brand</span>
        <h1 className="font-serif text-3xl sm:text-4xl text-neutral-900 tracking-wide">About Effat Collection</h1>
        <p className="text-xs text-neutral-600 max-w-md mx-auto tracking-wider">
          A celebration of timeless Pakistani couture and minimalist editorial design.
        </p>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-8 text-xs text-neutral-700 leading-relaxed font-sans">
        <div className="space-y-3">
          <h3 className="font-serif text-xl text-black">Our Heritage</h3>
          <p>
            Founded with a vision to redefine Pakistani luxury womenswear, <strong className="text-black">Effat Collection</strong> bridges classical artisanal craftsmanship—from hand-embroidered zardozi to delicate schiffli lawn—with a stark, minimalist editorial sensibility.
          </p>
          <p>
            Each garment is an homage to timeless grace, meticulously fabricated using pure raw silks, gossamer organza, and the finest Pima lawn.
          </p>
        </div>
      </div>
    </div>
  );
}
