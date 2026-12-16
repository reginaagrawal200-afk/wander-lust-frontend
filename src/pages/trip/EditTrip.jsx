import React from "react";
import TripForm from "../../components/common/TripForm";
import { useParams } from "react-router-dom";
import api from "../../api/axios";
import { useEffect } from "react";

const EditTrip = () => {
  const { id } = useParams();

  const [tripData, setTripData] = React.useState(null);

  useEffect(() => {
    const fetchTrip = async () => {
      const response = await api.get(`/trip/${id}`);

      setTripData(response.data);
    };

    fetchTrip();
  }, []);

  if (!tripData) {
    return <div>Loading...</div>;
  }
  return (
    <div>
      <TripForm tripDetails={tripData} />
    </div>
  );
};

export default EditTrip;
