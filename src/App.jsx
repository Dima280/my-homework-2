import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ListDetailPage from './pages/ListDetailPage';
import ListsPage from './pages/ListsPage';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Navigate to="/lists" replace />} />
                <Route path="/lists" element={<ListsPage />} />
                <Route path="/lists/:id" element={<ListDetailPage />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;