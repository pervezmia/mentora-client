"use client"
import { authClient, useSession } from '@/lib/auth-client';
import { Button } from '@heroui/react';
import { useRouter } from 'next/navigation';
import React from 'react';
import toast from 'react-hot-toast';

const EnrollmentButton = ({course}) => {
    const {data:session} = useSession();
    // console.log(session.user);
    const router = useRouter();
    const handleEnroll = async () => {
        const {data: jwtData} = await authClient.token();
        // console.log(jwtData);
        const token = jwtData?.token;
        if(!token){
            toast.error("authentication failed. Enrollment not add.");
            return;
        }
        
        const updatedData = {
            userId: session?.user?.id,
            studentName: session?.user?.name,
            studentEmail: session?.user?.email,
            courseTitle: course?.title,
            thumbnail: course?.thumbnail,
            courseId: course?._id,
        }

        console.log("updatedEnroll Data ",updatedData);

        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/enrollments/${course._id}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(updatedData)
            })
            // console.log(res);
            const data = await res.json();
            
            console.log(data,"hey data");

            if(!data){
                toast.error("Something is wrong!");
                return
            }
            if(data){
                toast.success("Enroll done!");
                
                router.push("/dashboard");
            }
        }
        

    return (
        <Button
            color="primary"
            size="lg"
            className="w-full font-bold shadow-lg mt-4"
            onPress={handleEnroll}
        >
            Enroll Now
        </Button> 
    );
};

export default EnrollmentButton;