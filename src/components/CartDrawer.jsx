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
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Drawer panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="relative z-10 w-full max-w-md bg-[#120b08] border-l border-amber-500/20 h-full flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-amber-500/15 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-amber-400" />
                <h2 className="font-display text-2xl text-[#fdf7f0]">Your Order Tray</h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close cart drawer"
                className="p-2 rounded-full hover:bg-[#1f140e] text-[#c7b5a6] hover:text-[#fdf7f0] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {orderPlaced ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h3 className="font-display text-3xl text-[#fdf7f0]">Order Firing Up!</h3>
                  <p className="text-sm text-[#c7b5a6] max-w-xs">
                    Order <strong className="text-amber-400">{orderPlaced.id}</strong> ({orderPlaced.itemsCount}{' '}
                    {orderPlaced.itemsCount === 1 ? 'item' : 'items'}) worth{' '}
                    <strong className="text-[#fdf7f0]">₹{orderPlaced.total}</strong> is being freshly prepared.
                  </p>
                  <div className="w-full rounded-2xl bg-[#1a110c] border border-amber-500/20 p-4 text-left text-xs space-y-2 text-[#d8c7b8]">
                    <div className="flex items-center justify-between">
                      <span className="text-emerald-400 font-semibold">● Kitchen Confirmed</span>
                      <span>Now</span>
                    </div>
                    <div className="flex items-center justify-between text-[#9e8a7b]">
                      <span>○ Kettle &amp; Wood Oven</span>
                      <span>~6 mins</span>
                    </div>
                    <div className="flex items-center justify-between text-[#9e8a7b]">
                      <span>○ Hot Dispatch</span>
                      <span>~15 mins</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-2 px-6 py-3 rounded-full bg-amber-500 text-[#150c07] font-bold text-sm hover:bg-amber-400 transition-colors cursor-pointer"
                  >
                    Continue Exploring
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-3">
                  <div className="w-16 h-16 rounded-full bg-[#1c120d] border border-amber-500/20 flex items-center justify-center text-amber-400/70">
                    <ShoppingBag className="w-7 h-7" />
                  </div>
                  <p className="font-display text-2xl text-[#fdf7f0]">Your tray is empty</p>
                  <p className="text-sm text-[#9e8a7b] max-w-xs">
                    Add steaming Masala Chai, crispy Samosas, or wood-fired Pizza from the 3D showcase.
                  </p>
                </div>
              ) : (
                <>
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-4 p-3.5 rounded-2xl bg-[#1a110c] border border-amber-500/15"
                    >
                      <img
                        src={item.image}
                        onError={(e) => {
                          e.currentTarget.src = getFallbackImageDataUri(item);
                        }}
                        alt={item.name}
                        className="w-20 h-20 rounded-xl object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-semibold text-sm text-[#fdf7f0] truncate">
                            {item.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className="text-[#9e8a7b] hover:text-red-400 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-xs text-[#9e8a7b] mt-0.5">₹{item.price} each</p>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center gap-2 rounded-full bg-[#120b08] border border-amber-500/25 px-2 py-1">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                              className="w-6 h-6 rounded-full hover:bg-amber-500 hover:text-[#120b08] flex items-center justify-center text-amber-300 transition-colors cursor-pointer"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-bold min-w-[16px] text-center">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                              className="w-6 h-6 rounded-full bg-amber-500 text-[#120b08] hover:bg-amber-400 flex items-center justify-center transition-colors cursor-pointer"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <span className="font-bold text-sm text-amber-400">
                            ₹{item.price * item.quantity}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Promo code box */}
                  <form onSubmit={handleApplyPromo} className="pt-2">
                    <label className="text-[11px] uppercase tracking-wider text-[#9e8a7b] block mb-1.5">
                      Promo Code (try <span className="text-amber-400">SIMMIFY10</span>)
                    </label>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Tag className="w-3.5 h-3.5 text-amber-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={promoInput}
                          onChange={(e) => setPromoInput(e.target.value)}
                          placeholder="SIMMIFY10"
                          className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#1a110c] border border-amber-500/20 text-xs text-[#fdf7f0] placeholder:text-[#6f5d50] focus:outline-none focus:border-amber-400"
                        />
                      </div>
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-xl bg-[#261811] border border-amber-500/30 text-xs font-semibold text-amber-300 hover:bg-amber-500 hover:text-[#140b06] transition-colors cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>
                    {promoError && <p className="text-xs text-orange-400 mt-1">{promoError}</p>}
                    {appliedPromo && (
                      <p className="text-xs text-emerald-400 mt-1">
                        Code {appliedPromo} applied: ₹{discount} saved!
                      </p>
                    )}
                  </form>
                </>
              )}
            </div>

            {/* Footer summary */}
            {cart.length > 0 && !orderPlaced && (
              <div className="p-6 border-t border-amber-500/15 bg-[#0f0907] space-y-4">
                <div className="space-y-2 text-xs text-[#c7b5a6]">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>₹{subtotal}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-400">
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
                  <div className="pt-2 border-t border-amber-500/15 flex justify-between text-base font-bold text-[#fdf7f0]">
                    <span>Total Payable</span>
                    <span className="text-amber-400">₹{grandTotal}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={onClearCart}
                    className="px-4 py-3 rounded-full border border-amber-500/20 text-xs font-semibold text-[#b8a596] hover:text-red-300 hover:border-red-400/40 transition-colors cursor-pointer"
                  >
                    Clear
                  </button>
                  <button
                    type="button"
                    onClick={handleCheckout}
                    className="flex-1 py-3.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-[#150c07] font-bold text-sm shadow-lg shadow-amber-500/25 hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer"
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
