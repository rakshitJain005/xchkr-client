import React from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './styles/App.css';
import RegistrationForm from './components/RegistrationForm/RegistrationForm';
import I98Details from './components/I98DetailsPage/I98DetailsPage';
import SearchForm from './components/SearchForm/SearchForm';
import Home from './components/HomePage/HomePage';

const App = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/candidate" element={<RegistrationForm />} />
                <Route path="/recruiter" element={<SearchForm />} />
                <Route path="/i98-details" element={<I98Details />} />
                <Route path="/callback" element={<RegistrationForm />} />
            </Routes>
        </BrowserRouter>
    )
};

export default App;