const OpenAI = require('openai');
const { saveChat } = require('../models/chatModel');
const { getAllProducts } = require('../models/productModel');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Palabras clave relacionadas con la tienda y computadores
const keywords = [
  'computador', 'laptop', 'pc', 'equipo', 'máquina', 'procesador', 'ram', 'gpu', 'stock', 'precio', 'modelo', 'marca', 'recomendación'
];

// Palabras clave para saludos y conversación general
const greetings = [
  'hola', 'buenos días', 'buenas tardes', 'buenas noches', 'saludos', 'hey', 'hello', 'buenas'
];

const handleChat = async (req, res) => {
  const question = req.body.message || req.body.question;
  try {
    const lowerQuestion = question.toLowerCase();

    // Si es un saludo o conversación general, responde de forma empática y amable
    if (greetings.some(word => lowerQuestion.includes(word))) {
      const answer = '¡Hola! 😊 Soy tu asistente virtual de la tienda. ¿En qué puedo ayudarte hoy con nuestros computadores o productos?';
      await saveChat(question, answer);
      return res.json({ answer });
    }

    // Si es una pregunta relacionada con la tienda o computadores
    const isRelated = keywords.some(word => lowerQuestion.includes(word));
    if (!isRelated) {
      const answer = '¡Gracias por tu mensaje! 😊 Estoy aquí para ayudarte con cualquier consulta sobre computadores o productos de nuestra tienda. ¿En qué puedo asesorarte hoy?';
      await saveChat(question, answer);
      return res.json({ answer });
    }

    // Obtén todos los productos de la base de datos
    const products = await getAllProducts();

    // Construye un contexto detallado con todos los productos y campos relevantes
    const productDetails = products.map(p =>
      `ID: ${p.id}, Marca: ${p.brand}, Modelo: ${p.model}, Procesador: ${p.processor}, RAM: ${p.ram_gb}GB, GPU: ${p.gpu_model || 'N/A'}, Almacenamiento: ${p.storage_type} ${p.storage_gb}GB, Stock: ${p.stock}, Precio: $${p.price}`
    ).join('\n');

    // Prompt con contexto completo y tono empático
    const systemPrompt = `Eres un asistente virtual empático, amable y experto en computadores. Aquí tienes la información completa y actualizada de todos los computadores disponibles:\n${productDetails}\nResponde las preguntas del usuario de forma cordial, usando esta información y proporciona detalles precisos sobre stock, especificaciones y recomendaciones según lo que te pregunten. Si el usuario hace preguntas generales, mantén la conversación enfocada en la tienda y sus productos, pero siempre con amabilidad.`;

    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: question }
      ],
      max_tokens: 512
    });

    const answer = response.choices[0].message.content;
    await saveChat(question, answer);
    res.json({ answer });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error generating response' });
  }
};

const chatBotResponse = (req, res) => {
  const { message } = req.body;
  res.json({ answer: '¡Hola! ¿En qué puedo ayudarte?' });
};

module.exports = {
  handleChat,
  chatBotResponse
};
