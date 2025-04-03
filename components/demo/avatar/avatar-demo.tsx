import React from "react";
import { Avatar, AvatarGroup, BitbucketAvatar, GitHubAvatar, GitLabAvatar } from "@/components/ui/avatar";

export const AvatarDemo = () => {
  return (
    <div className="min-h-[100vh] flex flex-col gap-5 items-center p-4">
      <div className="flex flex-col gap-2 w-3/4">
        <div className="font-bold text-xl dark:text-white">Group</div>
        <AvatarGroup
          members={[
            { username: "evilrabbit", src: "https://vercel.com/api/www/avatar?u=evilrabbit&s=64" },
            { username: "leerob", src: "https://vercel.com/api/www/avatar?u=leerob&s=64" },
            { username: "rauchg", src: "https://avatars.githubusercontent.com/rauchg?s=64" }
          ]}
          size={32}
        />
        <AvatarGroup
          limit={4}
          members={[
            { username: "sambecker", src: "https://vercel.com/api/www/avatar?u=sambecker&s=64" },
            { username: "rauno", src: "https://vercel.com/api/www/avatar?u=rauno&s=64" },
            { username: "shuding", src: "https://vercel.com/api/www/avatar?u=shuding&s=64" },
            { username: "skllcrn" },
            { username: "almonk" }
          ]}
          size={32}
        />
      </div>
      <div className="flex flex-col gap-2 w-3/4">
        <div className="font-bold text-xl dark:text-white">Git</div>
        <GitHubAvatar size={32} username="rauchg" src="https://avatars.githubusercontent.com/rauchg?s=64" />
        <GitLabAvatar size={32} username="leerob" src="https://vercel.com/api/www/avatar?u=leerob&s=64" />
        <BitbucketAvatar size={32} username="evilrabbit" src="https://vercel.com/api/www/avatar?u=evilrabbit&s=64" />
      </div>
      <div className="flex flex-col gap-2 w-3/4">
        <div className="font-bold text-xl dark:text-white">Placeholder</div>
        <Avatar placeholder size={90} />
      </div>
    </div>
  );
};