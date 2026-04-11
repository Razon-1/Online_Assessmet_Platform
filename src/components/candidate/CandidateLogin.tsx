import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from '../../hooks';
import { loginSuccess } from '../../store/authSlice';
import { mockAuthService, loginSchema, LoginFormData } from '../../utils';
import { LoginLayout } from '../../layouts/LoginLayout';

export const CandidateLogin: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      const user = await mockAuthService.login(data.email, data.password, 'candidate') as any;
      mockAuthService.setCurrentUser(user);
      dispatch(
        loginSuccess({
          id: user.id,
          email: user.email,
          role: 'candidate' as const,
          name: user.name,
        })
      );
      navigate('/candidate/dashboard');
    } catch (err: any) {
      setError('email', {
        type: 'manual',
        message: err.message || 'Login failed',
      });
    }
  };

  return (
    <LoginLayout>
      <div
        style={{
          width: '420px',
          backgroundColor: '#f6f7f9',
          padding: '28px',
          borderRadius: '10px',
          border: '1px solid #e5e7eb',
          textAlign: 'left',
        }}
      >
        <h2
          style={{
            textAlign: 'center',
            marginBottom: '20px',
            fontSize: '18px',
            fontWeight: 600,
            color: '#374151',
          }}
        >
          Sign In
        </h2>

        <form onSubmit={handleSubmit(onSubmit)}>
          {/* EMAIL */}
          <div style={{ marginBottom: '14px' }}>
            <label
              style={{
                fontSize: '12px',
                color: '#6b7280',
                marginBottom: '5px',
                display: 'block',
              }}
            >
              Email / User ID
            </label>
            <input
              {...register('email')}
              type="email"
              placeholder="Enter your email/User ID"
              style={{
                width: '100%',
                padding: '10px',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '13px',
                background: '#fff',
                outline: 'none',
              }}
            />
            {errors.email && (
              <p style={{ color: '#dc2626', fontSize: '12px', marginTop: '4px' }}>
                {errors.email.message}
              </p>
            )}
          </div>

          {/* PASSWORD */}
          <div style={{ marginBottom: '14px' }}>
            <label
              style={{
                fontSize: '12px',
                color: '#6b7280',
                marginBottom: '5px',
                display: 'block',
              }}
            >
              Password
            </label>
            <div style={{ position: 'relative' }}>
              <input
                {...register('password')}
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #d1d5db',
                  borderRadius: '6px',
                  fontSize: '13px',
                  background: '#fff',
                  outline: 'none',
                }}
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '10px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  fontSize: '14px',
                  color: '#6b7280',
                  cursor: 'pointer',
                }}
              >
                {showPassword ? '🙈' : '👁'}
              </span>
            </div>
            {errors.password && (
              <p style={{ color: '#dc2626', fontSize: '12px', marginTop: '4px' }}>
                {errors.password.message}
              </p>
            )}
          </div>

          {/* FORGOT */}
          <div
            style={{
              textAlign: 'right',
              fontSize: '12px',
              marginTop: '6px',
              marginBottom: '18px',
            }}
          >
            <a
              href="#forgot"
              style={{
                color: '#6d28d9',
                textDecoration: 'none',
              }}
            >
              Forget Password?
            </a>
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={isSubmitting}
            style={{
              width: '100%',
              padding: '11px',
              border: 'none',
              borderRadius: '6px',
              background: 'linear-gradient(90deg, #7c3aed, #4f46e5)',
              color: '#fff',
              fontWeight: 500,
              cursor: isSubmitting ? 'not-allowed' : 'pointer',
              opacity: isSubmitting ? 0.7 : 1,
            }}
          >
            {isSubmitting ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </LoginLayout>
  );
};
