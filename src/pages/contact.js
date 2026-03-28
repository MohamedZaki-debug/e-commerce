import React, { useState } from 'react';
import { FaUser, FaEnvelope, FaPen, FaPaperPlane} from 'react-icons/fa';

const ContactUs = () => {
    // 1. جمعنا كل الحقول في Object واحد بدل 3 مخازن منفصلة
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    // 2. Function واحدة بتحدث أي Input حسب الـ name بتاعه
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // 3. التحقق الذكي: بنشوف هل فيه أي قيمة فاضية في الـ Object
        const emptyFields = Object.values(formData).some(value => value.trim() === '');

        if (emptyFields) {
            alert("⚠️ Attention: Some fields are empty. Please complete the form!");
        } else {
            alert(`🚀 Message Sent! Thanks for reaching out, ${formData.name}.`);
            setFormData({ name: '', email: '', message: '' }); // تصفير الحقول
        }
    };

    // --- التنسيق ---
    const inputStyle = {
        width: '100%', padding: '12px 40px', borderRadius: '10px',
        border: '2px solid #edf2f7', marginBottom: '15px', outline: 'none',
        transition: '0.3s', boxSizing: 'border-box'
    };

    return (
        <div style={{ padding: '40px', backgroundColor: '#f7fafc', minHeight: '100vh' }}>
            <form onSubmit={handleSubmit} style={{ maxWidth: '450px', margin: 'auto', background: '#fff', padding: '30px', borderRadius: '15px', boxShadow: '0 10px 15px rgba(0,0,0,0.1)' }}>

                <h2 style={{ textAlign: 'center', marginBottom: '25px', color: '#2d3748' }}>Contact Us</h2>

                <div style={{ position: 'relative' }}>
                    <FaUser style={{ position: 'absolute', left: '12px', top: '15px', color: '#a0aec0' }} />
                    <input
                        name="name" // الـ name لازم يطابق اللي في الـ state
                        placeholder="Full Name"
                        style={inputStyle}
                        value={formData.name}
                        onChange={handleChange}
                    />
                </div>

                <div style={{ position: 'relative' }}>
                    <FaEnvelope style={{ position: 'absolute', left: '12px', top: '15px', color: '#a0aec0' }} />
                    <input
                        name="email"
                        type="email"
                        placeholder="Email Address"
                        style={inputStyle}
                        value={formData.email}
                        onChange={handleChange}
                    />
                </div>

                <div style={{ position: 'relative' }}>
                    <FaPen style={{ position: 'absolute', left: '12px', top: '15px', color: '#a0aec0' }} />
                    <textarea
                        name="message"
                        placeholder="How can we help?"
                        style={{ ...inputStyle, height: '120px', paddingLeft: '40px' }}
                        value={formData.message}
                        onChange={handleChange}
                    />
                </div>

                <button type="submit" style={{ width: '100%', padding: '14px', backgroundColor: '#3182ce', color: '#fff', border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px' }}>
                    <FaPaperPlane style={{ marginRight: '8px' }} /> Send Message
                </button>
            </form>
        </div>
    );
};

export default ContactUs;