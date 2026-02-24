/* ============================================
   LUXE Fashion - Chatbot (Gemini AI API)
   ============================================ */

(function() {
    // Elemen DOM
    const toggleBtn = document.getElementById('chatbotToggle');
    const chatWindow = document.getElementById('chatbotWindow');
    const closeBtn = document.getElementById('chatbotClose');
    const messagesContainer = document.getElementById('chatbotMessages');
    const input = document.getElementById('chatbotInput');
    const sendBtn = document.getElementById('chatbotSend');

    let isOpen = false;
    let isFirstOpen = true;
    let isProcessing = false;

    // Gemini API Config
    const API_KEY = 'AIzaSyArJf8QmIiqWiQnRl0rJ9O5Psc7fH_STBg';
    const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;

    // Riwayat chat untuk konteks percakapan
    const chatHistory = [];

    // System prompt agar chatbot tetap dalam konteks e-commerce fashion
    const SYSTEM_PROMPT = `Kamu adalah "LUXE Assistant", asisten virtual dari toko fashion online bernama LUXE Fashion. Kamu HARUS selalu menjawab dalam Bahasa Indonesia.

ATURAN PENTING:
1. Kamu HANYA boleh menjawab pertanyaan yang berkaitan dengan toko LUXE Fashion dan topik e-commerce fashion (produk, harga, ukuran, pengiriman, pembayaran, retur, promo, fashion tips, dll).
2. Jika user bertanya di luar topik e-commerce/fashion (misalnya politik, matematika, coding, dll), tolak dengan sopan dan arahkan kembali ke topik toko.
3. Jawab dengan ramah, singkat, dan informatif. Gunakan bahasa casual tapi tetap sopan.
4. Jangan gunakan format markdown (tidak pakai **, ##, dll). Gunakan teks biasa saja.

INFORMASI TOKO LUXE FASHION:

Produk yang dijual:
- Kaos Polos Premium - Rp 149.000 (cotton combed 30s, ukuran S/M/L/XL)
- Kemeja Flannel - Rp 259.000 (motif kotak klasik, ukuran S/M/L/XL)
- Kemeja Oxford - Rp 279.000 (bahan premium, ukuran S/M/L/XL)
- Celana Jogger - Rp 229.000 (terry cotton, ukuran S/M/L/XL)
- Celana Chino - Rp 289.000 (regular fit, ukuran 28/30/32/34)
- Celana Jeans Slim Fit - Rp 349.000 (denim stretch, ukuran 28/30/32/34)
- Hoodie Street Style - Rp 329.000 (fleece premium, ukuran M/L/XL)
- Jaket Denim - Rp 399.000 (denim tebal klasik, ukuran S/M/L/XL)
- Jaket Bomber - Rp 459.000 (parasut tahan air, ukuran M/L/XL)
- Topi Baseball Cap - Rp 89.000 (All Size)
- Kacamata Sunglasses - Rp 159.000 (UV protection, All Size)
- Tas Sling Bag - Rp 179.000 (canvas premium, All Size)

Size Guide:
- Baju S: dada 48cm, panjang 68cm
- Baju M: dada 50cm, panjang 70cm
- Baju L: dada 52cm, panjang 72cm
- Baju XL: dada 54cm, panjang 74cm
- Celana 28: pinggang 72cm | 30: 76cm | 32: 80cm | 34: 84cm

Pengiriman:
- Ongkir flat rate Rp 15.000 seluruh Indonesia
- Gratis ongkir pembelian di atas Rp 500.000
- Ekspedisi: JNE, J&T, SiCepat, AnterAja
- Estimasi: Jawa 2-3 hari, Luar Jawa 3-5 hari, Indonesia Timur 5-7 hari

Pembayaran: Transfer Bank (BCA, BNI, BRI, Mandiri), E-Wallet (GoPay, OVO, DANA, ShopeePay), Virtual Account, COD area tertentu.

Retur: Gratis dalam 7 hari, produk belum dipakai & tag terpasang. Tukar ukuran gratis 1x. Garansi produk cacat 100%.

Promo: Diskon hingga 50% koleksi baru, gratis ongkir belanja di atas Rp 500.000.

Kontak: WhatsApp 0812-3456-7890, Email info@luxefashion.com, Instagram @luxefashion. CS Senin-Jumat 08.00-21.00, Sabtu-Minggu 09.00-18.00.`;

    // ============================================
    // Fungsi Chatbot
    // ============================================

    // Kirim pesan ke Gemini API
    async function getAIResponse(userMessage) {
        // Tambah pesan user ke history
        chatHistory.push({
            role: 'user',
            parts: [{ text: userMessage }]
        });

        // Bangun request body dengan system instruction dan chat history
        const requestBody = {
            system_instruction: {
                parts: [{ text: SYSTEM_PROMPT }]
            },
            contents: chatHistory
        };

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(requestBody)
            });

            if (!response.ok) {
                throw new Error(`API error: ${response.status}`);
            }

            const data = await response.json();
            const botReply = data.candidates[0].content.parts[0].text;

            // Tambah jawaban bot ke history
            chatHistory.push({
                role: 'model',
                parts: [{ text: botReply }]
            });

            // Batasi history agar tidak terlalu panjang (maks 20 pesan)
            if (chatHistory.length > 20) {
                chatHistory.splice(0, 2);
            }

            return botReply;

        } catch (error) {
            console.error('Chatbot error:', error);

            // Hapus pesan user terakhir dari history karena gagal
            chatHistory.pop();

            return 'Maaf, saya sedang mengalami gangguan. Silakan coba lagi dalam beberapa saat, atau hubungi CS kami di WhatsApp 0812-3456-7890.';
        }
    }

    // Tambah pesan ke chat
    function addMessage(text, sender) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `chat-message ${sender}`;
        msgDiv.textContent = text;
        msgDiv.style.whiteSpace = 'pre-line';

        messagesContainer.appendChild(msgDiv);
        scrollToBottom();
    }

    // Typing indicator
    function showTyping() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'typing-indicator';
        typingDiv.id = 'typingIndicator';
        typingDiv.innerHTML = '<span></span><span></span><span></span>';
        messagesContainer.appendChild(typingDiv);
        scrollToBottom();
    }

    function hideTyping() {
        const typing = document.getElementById('typingIndicator');
        if (typing) typing.remove();
    }

    // Scroll ke bawah
    function scrollToBottom() {
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    // Proses input user
    async function handleUserInput() {
        const text = input.value.trim();
        if (!text || isProcessing) return;

        isProcessing = true;
        input.disabled = true;
        sendBtn.disabled = true;

        // Tampilkan pesan user
        addMessage(text, 'user');
        input.value = '';

        // Tampilkan typing indicator
        showTyping();

        // Kirim ke Gemini API
        const response = await getAIResponse(text);

        // Hapus typing indicator dan tampilkan jawaban
        hideTyping();
        addMessage(response, 'bot');

        isProcessing = false;
        input.disabled = false;
        sendBtn.disabled = false;
        input.focus();
    }

    // Toggle chatbot window
    function toggleChat() {
        isOpen = !isOpen;
        toggleBtn.classList.toggle('active', isOpen);

        if (isOpen) {
            chatWindow.classList.add('open');
            input.focus();

            // Pesan sambutan pertama kali
            if (isFirstOpen) {
                isFirstOpen = false;
                setTimeout(() => {
                    addMessage('Halo! Selamat datang di LUXE Fashion. Saya LUXE Assistant, siap membantu kamu. Tanya aja soal produk, harga, ukuran, pengiriman, atau apapun seputar belanja di toko kami!', 'bot');
                }, 500);
            }
        } else {
            chatWindow.classList.remove('open');
        }
    }

    // ============================================
    // Event Listeners
    // ============================================

    toggleBtn.addEventListener('click', toggleChat);

    closeBtn.addEventListener('click', () => {
        isOpen = false;
        toggleBtn.classList.remove('active');
        chatWindow.classList.remove('open');
    });

    sendBtn.addEventListener('click', handleUserInput);

    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            handleUserInput();
        }
    });

})();
