import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Contact = () => {
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Message envoyé:', message);
    alert(`Message envoyé: ${message}`);
    navigate('/');
  };

  return (
    <div>
      <h1>Contact</h1>
      <p>Envoyez-nous un message via ce formulaire.</p>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '1rem' }}>
          <label htmlFor="message" style={{ display: 'block', marginBottom: '0.5rem' }}>
            Votre message:
          </label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows="5"
            style={{
              width: '100%',
              maxWidth: '500px',
              padding: '0.5rem',
              fontSize: '14px'
            }}
            required
          />
        </div>
        <button 
          type="submit"
          style={{
            padding: '10px 20px',
            fontSize: '16px',
            backgroundColor: '#333',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Envoyer
        </button>
      </form>
    </div>
  );
};

export default Contact;

