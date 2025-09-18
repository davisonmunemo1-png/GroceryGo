import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Trash2, Plus, Check, X } from 'lucide-react'
import './App.css'

function App() {
  const [items, setItems] = useState([])
  const [newItem, setNewItem] = useState('')

  // Load items from localStorage on component mount
  useEffect(() => {
    const savedItems = localStorage.getItem('groceryItems')
    if (savedItems) {
      setItems(JSON.parse(savedItems))
    }
  }, [])

  // Save items to localStorage whenever items change
  useEffect(() => {
    localStorage.setItem('groceryItems', JSON.stringify(items))
  }, [items])

  const addItem = () => {
    if (newItem.trim() !== '') {
      const item = {
        id: Date.now(),
        text: newItem.trim(),
        completed: false
      }
      setItems([...items, item])
      setNewItem('')
    }
  }

  const toggleItem = (id) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    ))
  }

  const deleteItem = (id) => {
    setItems(items.filter(item => item.id !== id))
  }

  const clearCompleted = () => {
    setItems(items.filter(item => !item.completed))
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addItem()
    }
  }

  const completedCount = items.filter(item => item.completed).length
  const totalCount = items.length

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-4">
      <div className="max-w-md mx-auto">
        <Card className="shadow-lg">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-green-700 flex items-center justify-center gap-2">
              🛒 GroceryGo
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              {totalCount > 0 && `${completedCount}/${totalCount} items completed`}
            </p>
          </CardHeader>
          
          <CardContent className="space-y-4">
            {/* Add new item */}
            <div className="flex gap-2">
              <Input
                type="text"
                placeholder="Add grocery item..."
                value={newItem}
                onChange={(e) => setNewItem(e.target.value)}
                onKeyPress={handleKeyPress}
                className="flex-1"
              />
              <Button 
                onClick={addItem}
                className="bg-green-600 hover:bg-green-700"
                size="icon"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>

            {/* Grocery list */}
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {items.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <p>Your grocery list is empty</p>
                  <p className="text-sm">Add items above to get started!</p>
                </div>
              ) : (
                items.map(item => (
                  <div
                    key={item.id}
                    className={`flex items-center gap-3 p-3 rounded-lg border transition-all duration-200 ${
                      item.completed 
                        ? 'bg-gray-50 border-gray-200' 
                        : 'bg-white border-gray-300 hover:border-green-300'
                    }`}
                  >
                    <button
                      onClick={() => toggleItem(item.id)}
                      className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                        item.completed
                          ? 'bg-green-500 border-green-500 text-white'
                          : 'border-gray-300 hover:border-green-400'
                      }`}
                    >
                      {item.completed && <Check className="h-3 w-3" />}
                    </button>
                    
                    <span
                      className={`flex-1 ${
                        item.completed 
                          ? 'line-through text-gray-500' 
                          : 'text-gray-900'
                      }`}
                    >
                      {item.text}
                    </span>
                    
                    <button
                      onClick={() => deleteItem(item.id)}
                      className="flex-shrink-0 p-1 text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Clear completed button */}
            {completedCount > 0 && (
              <Button
                onClick={clearCompleted}
                variant="outline"
                className="w-full text-red-600 border-red-200 hover:bg-red-50"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Clear {completedCount} completed item{completedCount !== 1 ? 's' : ''}
              </Button>
            )}
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-6 text-sm text-gray-500">
          <p>Made with ❤️ for smart shopping</p>
        </div>
      </div>
    </div>
  )
}

export default App
