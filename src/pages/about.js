import { FaShieldAlt, FaLaptopCode, FaShippingFast, FaHeadset } from 'react-icons/fa';

const About = () => {
    // تنسيق الكارد الواحد
    const cardStyle = {
        backgroundColor: '#f8fafc',
        border: '1px solid #e2e8f0',
        borderRadius: '16px',
        padding: '24px',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '12px',
        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
    };

    return (
        <div style={{ padding: '60px 20px', backgroundColor: '#fff', minHeight: '100vh' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

                <h2 style={{ textAlign: 'center', fontSize: '32px', fontWeight: 'bold', marginBottom: '40px' }}>
                    Why Choose Us?
                </h2>

                {/* توزيع الكاردات جنب بعض */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '24px'
                }}>

                    <div style={cardStyle}>
                        <FaShieldAlt style={{ fontSize: '40px', color: '#2563eb' }} />
                        <h3 style={{ fontWeight: 'bold' }}>100% Authentic</h3>
                        <p style={{ fontSize: '14px', color: '#64748b' }}>Genuine warranty on all hardware components.</p>
                    </div>

                    <div style={cardStyle}>
                        <FaLaptopCode style={{ fontSize: '40px', color: '#2563eb' }} />
                        <h3 style={{ fontWeight: 'bold' }}>Next-Gen Devices</h3>
                        <p style={{ fontSize: '14px', color: '#64748b' }}>The latest technology gadgets and laptops.</p>
                    </div>

                    <div style={cardStyle}>
                        <FaShippingFast style={{ fontSize: '40px', color: '#2563eb' }} />
                        <h3 style={{ fontWeight: 'bold' }}>Express Delivery</h3>
                        <p style={{ fontSize: '14px', color: '#64748b' }}>Fast and secure shipping to your doorstep.</p>
                    </div>

                    <div style={cardStyle}>
                        <FaHeadset style={{ fontSize: '40px', color: '#2563eb' }} />
                        <h3 style={{ fontWeight: 'bold' }}>Expert Support</h3>
                        <p style={{ fontSize: '14px', color: '#64748b' }}>Our technical team is ready to help you.</p>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default About;