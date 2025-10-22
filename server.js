const express = require('express');
const axios = require('axios');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// 👉 Route chính: Salesforce sẽ call tới đây
app.post('/proxy', async (req, res) => {
  try {
    const { url, method, headers, body } = req.body;

    if (!url) {
      return res.status(400).json({ error: 'Missing URL in request body' });
    }

    console.log('Proxying request to:', url);

    const response = await axios({
      url,
      method: method || 'GET',
      headers,
      data: body,
      validateStatus: () => true // tránh axios tự throw lỗi
    });

    res.status(response.status).send(response.data);

  } catch (error) {
    console.error('Proxy error:', error.message);
    res.status(500).json({ error: error.message });
  }
});

app.get('/', (req, res) => {
  res.send('Proxy is running. Use POST /proxy with { url, method, headers, body }');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Proxy server running on port ${PORT}`));
