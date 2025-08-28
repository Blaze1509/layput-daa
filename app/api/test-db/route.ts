import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/user';

export async function GET(request: NextRequest) {
  try {
    console.log("🧪 Testing database connection...");
    await dbConnect();
    
    const userCount = await User.countDocuments();
    const users = await User.find({}, 'username email isOAuthUser oauthProvider createdAt').limit(10);
    
    return NextResponse.json({
      success: true,
      message: "Database connection successful",
      userCount,
      users: users.map(user => ({
        id: user._id,
        username: user.username,
        email: user.email,
        isOAuthUser: user.isOAuthUser,
        oauthProvider: user.oauthProvider,
        createdAt: user.createdAt
      }))
    });
  } catch (error) {
    console.error("❌ Database test error:", error);
    return NextResponse.json({
      success: false,
      error: error.message
    }, { status: 500 });
  }
}
