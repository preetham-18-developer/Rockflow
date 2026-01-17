import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Lock } from 'lucide-react';

const SignupPage = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        // Pure Frontend Login logic
        localStorage.setItem('rockflow_user', JSON.stringify({
            fullName: formData.fullName,
            email: formData.email,
            password: formData.password
        }));

        navigate('/login');
    };

    return (
        <div className="min-h-screen flex items-center justify-center relative px-6">
            <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] -z-10 animate-fade-in" />

            <div
                className="glass p-8 md:p-12 rounded-3xl w-full max-w-md animate-scale-in"
            >
                <div className="flex items-center gap-2 mb-10 justify-center">
                    <img src="/logo.png" alt="RockFlow AI" className="h-12 w-auto" />
                </div>

                <h2 className="text-3xl font-bold mb-2">Create Account</h2>
                <p className="text-gray-400 mb-8">Join the intelligence revolution.</p>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                        <input
                            type="text"
                            name="fullName"
                            placeholder="Full Name"
                            required
                            className="input-field pl-12"
                            onChange={handleChange}
                        />
                    </div>
                    <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                        <input
                            type="email"
                            name="email"
                            placeholder="Email Address"
                            required
                            className="input-field pl-12"
                            onChange={handleChange}
                        />
                    </div>
                    <div className="relative">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            required
                            className="input-field pl-12"
                            onChange={handleChange}
                        />
                    </div>
                    <div className="relative">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                        <input
                            type="password"
                            name="confirmPassword"
                            placeholder="Confirm Password"
                            required
                            className="input-field pl-12"
                            onChange={handleChange}
                        />
                    </div>

                    {error && <p className="text-primary text-sm font-medium">{error}</p>}

                    <button type="submit" className="btn-primary w-full py-4 text-lg">
                        Sign Up
                    </button>
                </form>

                <p className="text-center mt-8 text-gray-400">
                    Already have an account? <Link to="/login" className="text-primary hover:underline">Log in</Link>
                </p>
            </div>
        </div>
    );
};

export default SignupPage;
