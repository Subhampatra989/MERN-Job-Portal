import React from 'react';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Button } from '../ui/button';
import { Avatar, AvatarImage } from '../ui/avatar';
import { LogOut, User2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { USER_API_END_POINT } from '@/utils/constant';
import { setUser } from '@/redux/authSlice';
import { toast } from 'sonner';

const Navbar = () => {
    const { user } = useSelector((store) => store.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const logoutHandler = async () => {
        try {
            const res = await axios.get(
                `${USER_API_END_POINT}/logout`,
                { withCredentials: true }
            );

            if (res.data.success) {
                dispatch(setUser(null));
                navigate('/login');
                toast.success(res.data.message);
            }
        } catch (error) {
            console.error(
                'Logout error:',
                error.response?.data || error.message
            );

            toast.error(
                error.response?.data?.message || 'Logout failed'
            );
        }
    };

    return (
        <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur-xl">
            <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between">
                <div>
    <Link to="/" className="cursor-pointer text-[1.65rem] font-extrabold tracking-tight text-slate-900">
        Job<span className="text-indigo-600">Velora</span><span className="ml-1 inline-block h-2 w-2 rounded-full bg-cyan-400" />
    </Link>
</div>

                <div className="flex items-center gap-4 md:gap-10">
                    <ul className="flex items-center gap-3 text-sm font-semibold text-slate-600 md:gap-7">
                        {user && user.role === 'recruiter' ? (
                            <>
                                <li>
                                    <Link className="rounded-lg px-3 py-2 hover:bg-indigo-50 hover:text-indigo-700" to="/admin/companies">Companies</Link>
                                </li>
                                <li>
                                    <Link className="rounded-lg px-3 py-2 hover:bg-indigo-50 hover:text-indigo-700" to="/admin/jobs">Jobs</Link>
                                </li>
                            </>
                        ) : (
                            <>
                                <li><Link className="rounded-lg px-3 py-2 hover:bg-indigo-50 hover:text-indigo-700" to="/">Home</Link></li>
                                <li><Link className="rounded-lg px-3 py-2 hover:bg-indigo-50 hover:text-indigo-700" to="/jobs">Jobs</Link></li>
                                <li><Link className="rounded-lg px-3 py-2 hover:bg-indigo-50 hover:text-indigo-700" to="/browse">Browse</Link></li>
                            </>
                        )}
                    </ul>

                    {!user ? (
                        <div className="flex items-center gap-2">
                            <Link to="/login">
                                <Button variant="outline" className="rounded-xl border-slate-200 px-5 font-semibold text-slate-700 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700">Login</Button>
                            </Link>

                            <Link to="/signup">
                                <Button className="rounded-xl bg-indigo-600 px-5 font-semibold text-white shadow-sm hover:bg-indigo-700">
                                    Signup
                                </Button>
                            </Link>
                        </div>
                    ) : (
                        <Popover>
                            <PopoverTrigger asChild>
                                <Avatar className="cursor-pointer">
                                    <AvatarImage
                                        src={user?.profile?.profilePhoto}
                                        alt="Profile"
                                    />
                                </Avatar>
                            </PopoverTrigger>

                            <PopoverContent className="w-80 rounded-2xl border-slate-200 p-4 shadow-xl">
                                <div>
                                    <div className="flex gap-2 space-y-2">
                                        <Avatar className="cursor-pointer">
                                            <AvatarImage
                                                src={user?.profile?.profilePhoto}
                                                alt="Profile"
                                            />
                                        </Avatar>

                                        <div>
                                            <h4 className="font-medium">
                                                {user?.fullname}
                                            </h4>
                                            <p className="text-sm text-muted-foreground">
                                                {user?.profile?.bio}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex flex-col my-2 text-gray-600">
                                        {user?.role === 'student' && (
                                            <div className="flex w-fit items-center gap-2 cursor-pointer">
                                                <User2 />
                                                <Button variant="link" asChild>
                                                    <Link to="/profile">
                                                        View Profile
                                                    </Link>
                                                </Button>
                                            </div>
                                        )}

                                        <div className="flex w-fit items-center gap-2 cursor-pointer">
                                            <LogOut />
                                            <Button
                                                type="button"
                                                variant="link"
                                                onClick={logoutHandler}
                                            >
                                                Logout
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </PopoverContent>
                        </Popover>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Navbar;