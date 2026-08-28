import { Typography } from "../../atoms/typography/Typography";

interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  skills: string[];
  postedDate: string;
  description: string;
}

interface Props {
  cardDetails: Job;
}

export const JobCard=({cardDetails}:Props)=>{
    return (
        <div>
            <Typography>Position :</Typography> <Typography>{cardDetails.title}</Typography>
            <Typography>Experince :</Typography> <Typography>{cardDetails.experience}</Typography>
            <Typography>Location :</Typography> <Typography>{cardDetails.location}</Typography>
            <Typography>Description :</Typography> <Typography>{cardDetails.description}</Typography>

        </div>
    )
}