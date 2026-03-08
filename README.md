# React + Vite

# Install project dependencies
npm install

# Install axios for API requests
npm install axios

# Install JSON Server
npm install -D json-server

# Create db.json in project root
{
  "users": []
}

# Create .env file in project root
VITE_API_URL=http://localhost:3000/users

# Start JSON Server
npx json-server --watch db.json --port 3000

# Start React development server
npm run dev

# Check API endpoint in browser
http://localhost:3000/users



# GET (read all data)
axios.get(API_URL)

# GET one item
axios.get(`${API_URL}/1`)

# POST (create new item)
axios.post(API_URL, newData)

# PUT (update entire item)
axios.put(`${API_URL}/1`, updatedData)

# PATCH (update one field)
axios.patch(`${API_URL}/1`, { field: "new value" })

# DELETE (remove item)
axios.delete(`${API_URL}/1`)