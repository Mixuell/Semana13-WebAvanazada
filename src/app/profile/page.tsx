import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import Image from "next/image";

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);

  return (
    <div className="bg-gray-100 min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Profile</h1>
          <p className="text-lg text-gray-600 mb-2">
            Name:{" "}
            <span className="font-semibold">{session?.user?.name}</span>
          </p>
          <p className="text-lg text-gray-600 mb-2">
            Email:{" "}
            <span className="font-semibold">{session?.user?.email}</span>
          </p>
          {session?.user?.image && (
            <div className="mt-4">
              <p className="text-lg text-gray-600 mb-2">Image Profile:</p>
              <Image
                src={session.user.image}
                alt="Profile"
                width={100}
                height={100}
                className="w-16 h-16 rounded-full"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
