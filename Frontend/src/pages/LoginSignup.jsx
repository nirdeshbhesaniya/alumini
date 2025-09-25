import React, { useState, useEffect } from 'react';
import './LoginSignup.css';

const LoginSignup = ({ onClose, onLogin }) => {
    const [isLogin, setIsLogin] = useState(true);
    const [selectedRole, setSelectedRole] = useState('alumni');
    const [formData, setFormData] = useState({
        // Common fields
        name: '',
        email: '',
        mobileNumber: '',
        password: '',
        confirmPassword: '',

        // Admin specific fields
        designation: '',
        department: '',
        instituteEmail: '',

        // Student specific fields
        enrollmentNumber: '',
        degree: '',
        studentDepartment: '',
        batch: '',
        admissionYear: '',
        expectedGraduation: '',
        skills: '',
        interests: '',
        careerGoals: '',

        // Alumni specific fields
        graduationYear: '',
        alumniDepartment: '',
        currentCountry: '',
        currentCity: '',
        companyName: '',
        currentDesignation: '',
        industry: '',
        workLocation: '',
        linkedinProfile: '',
        careerHistory: '',
        expertise: '',
        achievements: '',
        willingToMentor: false,
        willingToProvideJobs: false,
        willingToDonate: false,

        // Login fields
        instituteId: '',
        adminPassword: '',
        otp: '',
        studentId: '',
        studentPassword: ''
    });

    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [otpSent, setOtpSent] = useState(false);
    const [otpTimer, setOtpTimer] = useState(0);

    // OTP Timer effect
    useEffect(() => {
        let timer;
        if (otpTimer > 0) {
            timer = setTimeout(() => setOtpTimer(otpTimer - 1), 1000);
        }
        return () => clearTimeout(timer);
    }, [otpTimer]);

    const resetForm = () => {
        setFormData({
            name: '',
            email: '',
            mobileNumber: '',
            password: '',
            confirmPassword: '',
            designation: '',
            department: '',
            instituteEmail: '',
            enrollmentNumber: '',
            degree: '',
            studentDepartment: '',
            batch: '',
            admissionYear: '',
            expectedGraduation: '',
            skills: '',
            interests: '',
            careerGoals: '',
            graduationYear: '',
            alumniDepartment: '',
            currentCountry: '',
            currentCity: '',
            companyName: '',
            currentDesignation: '',
            industry: '',
            workLocation: '',
            linkedinProfile: '',
            careerHistory: '',
            expertise: '',
            achievements: '',
            willingToMentor: false,
            willingToProvideJobs: false,
            willingToDonate: false,
            instituteId: '',
            adminPassword: '',
            otp: '',
            studentId: '',
            studentPassword: ''
        });
        setError('');
        setOtpSent(false);
    };

    const handleRoleChange = (role) => {
        setSelectedRole(role);
        resetForm();
    };

    const validateEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const validateMobile = (mobile) => {
        const mobileRegex = /^[6-9]\d{9}$/;
        return mobileRegex.test(mobile);
    };

    const validatePassword = (password) => {
        return password.length >= 6;
    };

    const sendOTP = async () => {
        if (!formData.mobileNumber) {
            setError('Please enter mobile number');
            return;
        }

        if (!validateMobile(formData.mobileNumber)) {
            setError('Please enter a valid 10-digit mobile number');
            return;
        }

        setIsLoading(true);
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));
            setOtpSent(true);
            setOtpTimer(30);
            setError('');
        } catch (error) {
            setError('Failed to send OTP. Please try again.');
            console.error('OTP Error:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
        setError('');
    };

    const handleToggleMode = () => {
        setIsLogin(!isLogin);
        resetForm();
    };

    const validateForm = () => {
        setError('');

        if (isLogin) {
            switch (selectedRole) {
                case 'admin':
                    if (!formData.instituteId || !formData.adminPassword) {
                        setError('Please enter Institute ID and Password');
                        return false;
                    }
                    break;
                case 'alumni':
                    if (!formData.mobileNumber) {
                        setError('Please enter mobile number');
                        return false;
                    }
                    if (!formData.otp && otpSent) {
                        setError('Please enter OTP');
                        return false;
                    }
                    break;
                case 'student':
                    if (!formData.studentId || !formData.studentPassword) {
                        setError('Please enter Student ID and Password');
                        return false;
                    }
                    break;
            }
        } else {
            // Registration validation
            if (!formData.name || !formData.email) {
                setError('Please fill in all required fields');
                return false;
            }

            if (!validateEmail(formData.email)) {
                setError('Please enter a valid email address');
                return false;
            }

            if (formData.password && !validatePassword(formData.password)) {
                setError('Password must be at least 6 characters long');
                return false;
            }

            if (selectedRole === 'alumni' && (!formData.graduationYear || !formData.degree)) {
                setError('Please fill in graduation details');
                return false;
            }

            if (selectedRole === 'student' && (!formData.course || !formData.year)) {
                setError('Please fill in course details');
                return false;
            }
        }

        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        // For alumni login, handle OTP flow
        if (isLogin && selectedRole === 'alumni' && !otpSent) {
            await sendOTP();
            return;
        }

        setIsLoading(true);
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));

            const userData = {
                role: selectedRole,
                name: formData.name || `${selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)} User`,
                email: formData.email || `${selectedRole}@Alumni Hub.com`,
                avatar: 'https://via.placeholder.com/40',
                ...formData
            };

            console.log(`${isLogin ? 'Login' : 'Registration'} successful:`, userData);

            if (onLogin) {
                onLogin(userData);
            }

            if (onClose) {
                onClose();
            }
        } catch (err) {
            setError('Authentication failed. Please try again.');
            console.error('Authentication Error:', err);
        } finally {
            setIsLoading(false);
        }
    };

    const renderLoginForm = () => {
        switch (selectedRole) {
            case 'admin':
                return (
                    <>
                        <input
                            type="text"
                            name="instituteId"
                            value={formData.instituteId}
                            onChange={handleChange}
                            placeholder="Institute ID"
                            required
                        />
                        <input
                            type="password"
                            name="adminPassword"
                            value={formData.adminPassword}
                            onChange={handleChange}
                            placeholder="Admin Password"
                            required
                        />
                    </>
                );

            case 'alumni':
                return (
                    <>
                        <div className="mobile-input-group">
                            <input
                                type="tel"
                                name="mobileNumber"
                                value={formData.mobileNumber}
                                onChange={handleChange}
                                placeholder="Mobile Number (10 digits)"
                                maxLength="10"
                                required
                            />
                            <button
                                type="button"
                                onClick={sendOTP}
                                disabled={otpSent && otpTimer > 0}
                                className="otp-btn"
                            >
                                {otpSent ? (otpTimer > 0 ? `Resend in ${otpTimer}s` : 'Resend OTP') : 'Send OTP'}
                            </button>
                        </div>
                        {otpSent && (
                            <input
                                type="text"
                                name="otp"
                                value={formData.otp}
                                onChange={handleChange}
                                placeholder="Enter 6-digit OTP"
                                maxLength="6"
                                required
                            />
                        )}
                    </>
                );

            case 'student':
                return (
                    <>
                        <input
                            type="text"
                            name="studentId"
                            value={formData.studentId}
                            onChange={handleChange}
                            placeholder="Student ID"
                            required
                        />
                        <input
                            type="password"
                            name="studentPassword"
                            value={formData.studentPassword}
                            onChange={handleChange}
                            placeholder="Admin Given Password"
                            required
                        />
                    </>
                );

            default:
                return null;
        }
    };

    const renderRegistrationForm = () => {
        return (
            <>
                <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Full Name"
                    required
                />
                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email Address"
                    required
                />

                {selectedRole === 'alumni' && (
                    <>
                        <input
                            type="tel"
                            name="mobileNumber"
                            value={formData.mobileNumber}
                            onChange={handleChange}
                            placeholder="Mobile Number"
                            maxLength="10"
                            required
                        />
                        <div className="form-row">
                            <input
                                type="number"
                                name="graduationYear"
                                value={formData.graduationYear}
                                onChange={handleChange}
                                placeholder="Graduation Year"
                                min="1980"
                                max="2030"
                                required
                            />
                            <input
                                type="text"
                                name="degree"
                                value={formData.degree}
                                onChange={handleChange}
                                placeholder="Degree"
                                required
                            />
                        </div>
                        <input
                            type="text"
                            name="currentCompany"
                            value={formData.currentCompany}
                            onChange={handleChange}
                            placeholder="Current Company (Optional)"
                        />
                    </>
                )}

                {selectedRole === 'student' && (
                    <>
                        <input
                            type="text"
                            name="studentId"
                            value={formData.studentId}
                            onChange={handleChange}
                            placeholder="Student ID"
                            required
                        />
                        <div className="form-row">
                            <input
                                type="text"
                                name="course"
                                value={formData.course}
                                onChange={handleChange}
                                placeholder="Course"
                                required
                            />
                            <select
                                name="year"
                                value={formData.year}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select Year</option>
                                <option value="1">1st Year</option>
                                <option value="2">2nd Year</option>
                                <option value="3">3rd Year</option>
                                <option value="4">4th Year</option>
                            </select>
                        </div>
                    </>
                )}

                {selectedRole === 'admin' && (
                    <input
                        type="text"
                        name="instituteId"
                        value={formData.instituteId}
                        onChange={handleChange}
                        placeholder="Institute ID"
                        required
                    />
                )}
            </>
        );
    };

    return (
        <div className="login-signup-overlay" onClick={onClose}>
            <div className="login-signup-modal" onClick={(e) => e.stopPropagation()}>
                <button className="auth-close" onClick={onClose}>×</button>

                <div className="auth-header">
                    <h2>{isLogin ? 'Welcome Back' : 'Join Alumni Hub'}</h2>
                    <p>{isLogin ? 'Sign in to your account' : 'Create your account'}</p>
                </div>

                {/* Mode Toggle */}
                <div className="auth-toggle">
                    <button
                        className={isLogin ? 'active' : ''}
                        onClick={handleToggleMode}
                    >
                        Login
                    </button>
                    <button
                        className={!isLogin ? 'active' : ''}
                        onClick={handleToggleMode}
                    >
                        Register
                    </button>
                </div>

                {/* Role Selection */}
                <div className="role-selector">
                    <label>Select your role:</label>
                    <div className="role-buttons">
                        <button
                            type="button"
                            className={selectedRole === 'admin' ? 'role-btn active' : 'role-btn'}
                            onClick={() => handleRoleChange('admin')}
                        >
                            <span className="role-icon">⚙️</span>
                            Admin
                        </button>
                        <button
                            type="button"
                            className={selectedRole === 'alumni' ? 'role-btn active' : 'role-btn'}
                            onClick={() => handleRoleChange('alumni')}
                        >
                            <span className="role-icon">🎓</span>
                            Alumni
                        </button>
                        <button
                            type="button"
                            className={selectedRole === 'student' ? 'role-btn active' : 'role-btn'}
                            onClick={() => handleRoleChange('student')}
                        >
                            <span className="role-icon">📚</span>
                            Student
                        </button>
                    </div>
                </div>

                {/* Error Message */}
                {error && <div className="error-message">{error}</div>}

                {/* Form */}
                <form onSubmit={handleSubmit} className="auth-form">
                    {isLogin ? renderLoginForm() : renderRegistrationForm()}

                    <button
                        type="submit"
                        className="auth-submit-btn"
                        disabled={isLoading || (selectedRole === 'alumni' && isLogin && !otpSent)}
                    >
                        {isLoading ? 'Processing...' :
                            (isLogin ?
                                (selectedRole === 'alumni' && !otpSent ? 'Send OTP' : 'Login') :
                                'Create Account')}
                    </button>
                </form>

                {/* Additional Info */}
                <div className="auth-info">
                    {isLogin ? (
                        <p>Don't have an account? <button onClick={handleToggleMode} className="link-btn">Register here</button></p>
                    ) : (
                        <p>Already have an account? <button onClick={handleToggleMode} className="link-btn">Login here</button></p>
                    )}
                </div>

                {/* Role-specific Help */}
                <div className="auth-help">
                    {selectedRole === 'admin' && (
                        <p><strong>Admin Login:</strong> Use your institute-provided credentials</p>
                    )}
                    {selectedRole === 'alumni' && (
                        <p><strong>Alumni Login:</strong> Enter your registered mobile number to receive OTP</p>
                    )}
                    {selectedRole === 'student' && (
                        <p><strong>Student Login:</strong> Use your student ID and password provided by admin</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default LoginSignup;