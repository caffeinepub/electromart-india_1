import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Phone } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

interface WhatsAppOrderDialogProps {
  open: boolean;
  onClose: () => void;
  productName?: string;
}

export function WhatsAppOrderDialog({
  open,
  onClose,
  productName,
}: WhatsAppOrderDialogProps) {
  const waMessage = productName
    ? `Hi! I'm interested in ordering: ${productName}. Please let me know the availability and delivery details.`
    : "Hi! I'd like to place an order. Please assist me.";

  const waUrl = `https://wa.me/919568149538?text=${encodeURIComponent(waMessage)}`;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent
        data-ocid="order-dialog"
        className="glass-dark border border-white/10 max-w-md"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-xl text-foreground">
            Order via WhatsApp
          </DialogTitle>
          <DialogDescription className="font-body text-muted-foreground">
            Send us a product screenshot on WhatsApp to order.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 pt-2">
          {/* Instructions */}
          <div className="p-4 rounded-xl bg-[#25D366]/5 border border-[#25D366]/20">
            <p className="text-sm font-body text-foreground leading-relaxed">
              📸 Take a screenshot of the product page and send it on WhatsApp
              to place your order. Our team will respond within minutes.
            </p>
          </div>

          {/* Delivery note */}
          <div className="p-3 rounded-lg bg-amber-500/5 border border-amber-500/20">
            <p className="text-xs font-body text-amber-400">
              🚚 Delivery charges applicable. Estimated delivery: 4–7 business
              days.
            </p>
          </div>

          {productName && (
            <p className="text-sm font-body text-muted-foreground">
              Product:{" "}
              <span className="text-foreground font-medium">{productName}</span>
            </p>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col gap-3 pt-2">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="order-whatsapp-btn"
              className="flex items-center justify-center gap-3 w-full py-4 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white font-display font-semibold text-base transition-smooth shadow-lg hover:shadow-glow active:scale-95"
              onClick={onClose}
            >
              <SiWhatsapp className="w-5 h-5" />
              Order on WhatsApp
            </a>
            <a
              href="tel:+919568149538"
              data-ocid="order-call-btn"
              className="flex items-center justify-center gap-3 w-full py-3 rounded-xl border border-border text-foreground font-body font-medium text-sm hover:bg-muted/50 transition-smooth"
              onClick={onClose}
            >
              <Phone className="w-4 h-4 text-primary" />
              Call: +91 9568149538
            </a>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default WhatsAppOrderDialog;
