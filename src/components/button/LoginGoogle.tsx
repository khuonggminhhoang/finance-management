'use client';

import { CredentialResponse, GoogleLogin } from '@react-oauth/google';
import { useRouter } from 'next/navigation';
import { useGoogleLogin } from '@/hooks/useGoogleLogin';
import { toast } from 'sonner';

export default function LoginGoogle() {
  const router = useRouter();
  const { loginGoogle } = useGoogleLogin();

  const loginSuccess = async (response: CredentialResponse) => {
    if (!response.credential) {
      toast.error('Login Failed', { description: 'No credential received' });
      return;
    }
    const isLogin = await loginGoogle({
      credential: response.credential,
      clientId: response.clientId ?? '',
    });
    if (isLogin) router.replace('/');
  };

  return (
    <GoogleLogin
      shape="rectangular"
      text="continue_with"
      ux_mode="popup"
      onSuccess={loginSuccess}
      onError={() => {
        toast.error('LOGIN FAILED', { description: 'google login error' });
      }}
    />
  );
}
