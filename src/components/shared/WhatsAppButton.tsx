import { MessageCircle } from 'lucide-react';
const WhatsAppButton = () => {
    return (
        <button
            onClick={() => window.open('https://wa.me/5511999999999', '_blank')}
            className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#20BA5A] text-white rounded-full shadow-lg hover:shadow-2xl transition-colors duration-300"
        >
            <MessageCircle size={28} className="group-hover:scale-110 transition-transform" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-pulse"></span>
        </button>
    );
};

export default WhatsAppButton;