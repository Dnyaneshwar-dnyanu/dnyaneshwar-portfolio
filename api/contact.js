import { Resend } from "resend";

// Helper to escape HTML characters and prevent HTML/XSS injection in the email template
const escapeHTML = (str) => {
    if (!str) return "";
    return str.replace(/[&<>'"]/g, (tag) => {
        const chars = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        };
        return chars[tag] || tag;
    });
};

export default async function handler(req, res) {
    return handleContact(req, res, process.env);
}

export async function handleContact(req, res, env) {
    // 1. Enforce POST requests
    if (req.method !== "POST") {
        return res.status(405).json({
            error: "Method Not Allowed",
        });
    }

    try {
        const { name, email, message } = req.body ?? {};

        // 2. Validate presence and type of body parameters
        if (!name || typeof name !== "string" || !name.trim()) {
            return res.status(400).json({ error: "Missing or invalid name." });
        }
        if (!email || typeof email !== "string" || !email.trim()) {
            return res.status(400).json({ error: "Missing or invalid email." });
        }
        if (!message || typeof message !== "string" || !message.trim()) {
            return res.status(400).json({ error: "Missing or invalid message." });
        }

        // 3. Prevent excessive payload lengths
        if (name.length > 100 || email.length > 100 || message.length > 5000) {
            return res.status(400).json({ error: "Input length exceeds safety thresholds." });
        }

        // 4. Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.trim())) {
            return res.status(400).json({ error: "Please provide a valid email format." });
        }

        // 5. Sanitize / Escape input values
        const safeName = escapeHTML(name.trim());
        const safeEmail = escapeHTML(email.trim());
        const safeMessage = escapeHTML(message.trim());

        // 6. Send email notification
        const { RESEND_API_KEY, EMAIL_FROM, EMAIL_TO } = env;
        if (!RESEND_API_KEY?.trim() || !EMAIL_FROM?.trim() || !EMAIL_TO?.trim()) {
            console.error("Contact email configuration is incomplete. Check RESEND_API_KEY, EMAIL_FROM and EMAIL_TO.");
            return res.status(503).json({ error: "Email delivery is not configured." });
        }
        const resend = new Resend(RESEND_API_KEY.trim());
        const { error } = await resend.emails.send({
            from: EMAIL_FROM.trim(),
            to: [EMAIL_TO.trim()],
            replyTo: email.trim(),
            subject: `Portfolio Contact from ${safeName}`,
            html: `
                <h2>New Contact</h2>
                <p><b>Name:</b> ${safeName}</p>
                <p><b>Email:</b> ${safeEmail}</p>
                <p><b>Message:</b></p>
                <p style="white-space: pre-wrap;">${safeMessage}</p>
            `,
        });

        // 7. Hide detailed system errors from clients
        if (error) {
            console.error("Resend rejected the contact email:", error.name);
            return res.status(502).json({
                error: "Failed to dispatch notification email.",
            });
        }

        return res.status(200).json({
            success: true,
        });

    } catch (err) {
        console.error("Contact email failed:", err.name);
        return res.status(500).json({
            error: "An unexpected server error occurred.",
        });
    }
}
