import { Button, Chip } from "@heroui/react";
import Image from "next/image";
import React from "react";
import CancelEnrollButton from "./CancelEnrolButton";
import Link from "next/link";

const EnrollmentCard = ({ enrollments }) => {
    
  return (
    <>
      <div className="w-full md:w-3/4">
        
        {enrollments.length === 0 ? (
          <div className="p-12 text-center bg-slate-50 border rounded-2xl">
            <p className="mb-4">No Courses yet</p>
            <Link href="/courses">
              <Button>Browse Courses</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {enrollments.map((enrollment) => (
              <div
                key={enrollment._id}
                className="flex gap-4 p-4 bg-white border rounded-xl"
              >
            
                <Image
                  src={enrollment?.thumbnail}
                  alt={enrollment?.courseTitle}
                  width={120}
                  height={90}
                  className="rounded-lg object-cover"
                />

                <div className="flex flex-col grow justify-between">
                  <div>
                    <h3 className="font-bold">{enrollment?.courseTitle}</h3>
                    <p className="text-sm text-slate-500">
                      Enrolled On: {new Date(enrollment?.enrolledAt).toDateString()}
                    </p>
                  </div>

                  <div className="flex justify-between items-center">
                    <Chip color="success" size="sm">
                      Active
                    </Chip>

                    <CancelEnrollButton courseId={enrollment.courseId} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default EnrollmentCard;
