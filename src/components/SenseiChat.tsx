
import { useState } from 'react';
import './SenseiChat.css';
import { TextField, Button, Paper, Typography, Avatar, CircularProgress } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { sendMessageToBot } from '../firebase'; // Importa la función para comunicarse con el bot

const SenseiChat = () => {
  const [messages, setMessages] = useState([
    { text: '¡Hola! Soy Genki-Sensei, tu co-piloto de desarrollo para Astro y Firebase. ¿En qué puedo ayudarte hoy?', sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (input.trim() !== '') {
      const userMessage = { text: input, sender: 'user' };
      setMessages(prevMessages => [...prevMessages, userMessage]);
      setInput('');
      setIsLoading(true);

      try {
        const botResponse = await sendMessageToBot(input);
        setMessages(prevMessages => [...prevMessages, { text: botResponse, sender: 'bot' }]);
      } catch (error) {
        setMessages(prevMessages => [...prevMessages, { text: 'Lo siento, ha ocurrido un error.', sender: 'bot' }]);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInput(event.target.value);
  };

  return (
    <Paper className="chat-container" elevation={3}>
      <Typography variant="h4" className="chat-header">
        Genki-Sensei
      </Typography>
      <div className="message-area">
        {messages.map((msg, index) => (
          <div key={index} className={`message ${msg.sender}`}>
            <Avatar className="avatar">{msg.sender === 'bot' ? 'GS' : 'U'}</Avatar>
            <Typography variant="body1">{msg.text}</Typography>
          </div>
        ))}
        {isLoading && (
          <div className="message bot">
            <Avatar className="avatar">GS</Avatar>
            <CircularProgress size={20} />
          </div>
        )}
      </div>
      <div className="input-area">
        <TextField
          label="Escribe un mensaje"
          variant="outlined"
          fullWidth
          value={input}
          onChange={handleInputChange}
          onKeyPress={(e) => e.key === 'Enter' && !isLoading && handleSend()}
          disabled={isLoading}
        />
        <Button
          variant="contained"
          color="primary"
          endIcon={<SendIcon />}
          onClick={handleSend}
          disabled={isLoading}
        >
          Enviar
        </Button>
      </div>
    </Paper>
  );
};

export default SenseiChat;
