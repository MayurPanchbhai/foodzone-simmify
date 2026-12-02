import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { getFallbackImageDataUri } from '../utils/textureFallback';

export function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) {
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(null);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = appliedPromo === 'SIMMIFY10' ? Math.round(subtotal * 0.1) : 0;
  const discountedSubtotal = Math.max(0, subtotal - discount);
  const gst = Math.round(discountedSubtotal * 0.05);
  const deliveryFee = subtotal === 0 || subtotal >= 299 ? 0 : 30;
  const grandTotal = discountedSubtotal + gst + deliveryFee;

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (code === 'SIMMIFY10') {
      setAppliedPromo('SIMMIFY10');
      setPromoError('');
    } else {
      setPromoError('Try code SIMMIFY10 for 10% off');
    }
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;
    const orderId = `FZ-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderPlaced({
      id: orderId,
      total: grandTotal,
      itemsCount: cart.reduce((s, i) => s + i.quantity, 0),
    });
    onClearCart();
    setAppliedPromo(null);
    setPromoInput('');
  };

  const handleClose = () => {
    setOrderPlaced(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#1E1814]/45 backdrop-blur-sm"
          />

          {/* Drawer panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="relative z-10 w-full max-w-md bg-[#FAF6F0] border-l border-[#E5D9C8] h-full flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#E5D9C8] bg-[#FDFBF7] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#C45B38]" />
                <h2 className="font-display text-2xl text-[#1E1814]">Your Order Tray</h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close cart drawer"
                className="p-2 rounded-full hover:bg-[#F3ECE2] text-[#6E5D52] hover:text-[#1E1814] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {orderPlaced ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#EEF2E6] border border-[#5A6B47]/35 flex items-center justify-center text-[#4A5938]">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h3 className="font-display text-3xl text-[#1E1814]">Order Firing Up!</h3>
                  <p className="text-sm text-[#57493F] max-w-xs">
                    Order <strong className="text-[#C45B38]">{orderPlaced.id}</strong> ({orderPlaced.itemsCount}{' '}
                    {orderPlaced.itemsCount === 1 ? 'item' : 'items'}) worth{' '}
                    <strong className="text-[#1E1814]">₹{orderPlaced.total}</strong> is being freshly prepared.
                  </p>
                  <div className="w-full rounded-2xl bg-[#FDFBF7] border border-[#E5D9C8] p-4 text-left text-xs space-y-2 text-[#4A3D34]">
                    <div className="flex items-center justify-between">
                      <span className="text-[#4A5938] font-semibold">● Kitchen Confirmed</span>
                      <span>Now</span>
                    </div>
                    <div className="flex items-center justify-between text-[#7D6D61]">
                      <span>○ Kettle &amp; Wood Oven</span>
                      <span>~6 mins</span>
                    </div>
                    <div className="flex items-center justify-between text-[#7D6D61]">
                      <span>○ Hot Dispatch</span>
                      <span>~15 mins</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-2 px-6 py-3 rounded-full bg-[#1E1814] text-[#FAF6F0] font-bold text-sm hover:bg-[#342922] transition-colors cursor-pointer"
                  >
                    Continue Exploring
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-3">
                  <div className="w-16 h-16 rounded-full bg-[#F3ECE2] border border-[#E5D9C8] flex items-center justify-center text-[#8B7665]">
                    <ShoppingBag className="w-7 h-7" />
                  </div>
                  <p className="font-display text-2xl text-[#1E1814]">Your tray is empty</p>
                  <p className="text-sm text-[#6E5D52] max-w-xs">
                    Add steaming Masala Chai, crispy Samosas, or wood-fired Pizza from the menu.
                  </p>
                </div>
              ) : (
                <>
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-4 p-3.5 rounded-2xl bg-[#FDFBF7] border border-[#E5D9C8]"
                    >
                      <img
                        src={item.image}
                        crossOrigin="anonymous"
                        onError={(e) => {
                          e.currentTarget.src = getFallbackImageDataUri(item);
                        }}
                        alt={item.name}
                        className="w-20 h-20 rounded-xl object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-semibold text-sm text-[#1E1814] truncate">
                            {item.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className="text-[#8B7665] hover:text-[#C45B38] transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-xs text-[#6E5D52] mt-0.5">₹{item.price} each</p>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center gap-2 rounded-full bg-[#F3ECE2] border border-[#E5D9C8] px-2 py-1">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                              className="w-6 h-6 rounded-full hover:bg-[#C45B38] hover:text-[#FAF6F0] flex items-center justify-center text-[#1E1814] transition-colors cursor-pointer"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-bold min-w-[16px] text-center text-[#1E1814]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                              className="w-6 h-6 rounded-full bg-[#C45B38] text-[#FAF6F0] hover:bg-[#AF4D2D] flex items-center justify-center transition-colors cursor-pointer"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <span className="font-bold text-sm text-[#C45B38]">
                            ₹{item.price * item.quantity}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Promo code box */}
                  <form onSubmit={handleApplyPromo} className="pt-2">
                    <label className="text-[11px] uppercase tracking-wider text-[#6E5D52] block mb-1.5">
                      Promo Code (try <span className="text-[#C45B38] font-semibold">SIMMIFY10</span>)
                    </label>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Tag className="w-3.5 h-3.5 text-[#5A6B47] absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={promoInput}
                          onChange={(e) => setPromoInput(e.target.value)}
                          placeholder="SIMMIFY10"
                          className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#FDFBF7] border border-[#DFD2C0] text-xs text-[#1E1814] placeholder:text-[#A39385] focus:outline-none focus:border-[#C45B38]"
                        />
                      </div>
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-xl bg-[#F3ECE2] border border-[#D8CBB8] text-xs font-semibold text-[#1E1814] hover:bg-[#1E1814] hover:text-[#FAF6F0] transition-colors cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>
                    {promoError && <p className="text-xs text-[#C45B38] mt-1">{promoError}</p>}
                    {appliedPromo && (
                      <p className="text-xs text-[#4A5938] font-medium mt-1">
                        Code {appliedPromo} applied: ₹{discount} saved!
                      </p>
                    )}
                  </form>
                </>
              )}
            </div>

            {/* Footer summary */}
            {cart.length > 0 && !orderPlaced && (
              <div className="p-6 border-t border-[#E5D9C8] bg-[#FDFBF7] space-y-4">
                <div className="space-y-2 text-xs text-[#57493F]">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>₹{subtotal}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-[#4A5938] font-medium">
                      <span>Promo (SIMMIFY10)</span>
                      <span>-₹{discount}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>GST (5%)</span>
                    <span>₹{gst}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery {subtotal >= 299 ? '(Free above ₹299)' : ''}</span>
                    <span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
                  </div>
                  <div className="pt-2 border-t border-[#E5D9C8] flex justify-between text-base font-bold text-[#1E1814]">
                    <span>Total Payable</span>
                    <span className="text-[#C45B38]">₹{grandTotal}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={onClearCart}
                    className="px-4 py-3 rounded-full border border-[#DFD2C0] text-xs font-semibold text-[#6E5D52] hover:text-[#C45B38] hover:border-[#C45B38]/40 transition-colors cursor-pointer"
                  >
                    Clear
                  </button>
                  <button
                    type="button"
                    onClick={handleCheckout}
                    className="flex-1 py-3.5 rounded-full bg-[#C45B38] hover:bg-[#AF4D2D] text-[#FAF6F0] font-bold text-sm shadow-md shadow-[#C45B38]/20 active:scale-[0.99] transition-all cursor-pointer"
                  >
                    Place Order · ₹{grandTotal}
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
