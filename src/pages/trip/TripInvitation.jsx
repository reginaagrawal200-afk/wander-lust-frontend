import { useEffect, useState } from "react";
import {
  Link,
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import { CalendarDays, Check, X } from "lucide-react";
import api from "../../api/axios";
import { Button } from "../../components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import { toast } from "../../components/ui/toast";
import useAuth from "../../hooks/useAuth";

const TripInvitation = () => {
  const { id, invitationId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { onLogout } = useAuth();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const [invitationData, setInvitationData] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [invitedEmail, setInvitedEmail] = useState("");
  const [requiresAccountSwitch, setRequiresAccountSwitch] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let active = true;

    if (!token) {
      return undefined;
    }

    api
      .get(`/trip/${id}/invitations/${invitationId}`, {
        params: { token },
      })
      .then((response) => {
        if (active) setInvitationData(response.data);
      })
      .catch((error) => {
        if (active) {
          const message =
            error.response?.data?.message ||
            error.message ||
            "Unable to load this invitation.";
          setErrorMessage(message);
          setInvitedEmail(error.response?.data?.invitedEmail || "");
          setRequiresAccountSwitch(message.startsWith("Sign in with "));
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id, invitationId, token]);

  const switchAccount = () => {
    onLogout();
    navigate("/login", {
      state: { from: location, invitedEmail },
      replace: true,
    });
  };

  const createInvitedAccount = () => {
    onLogout();
    navigate("/register", {
      state: { from: location, invitedEmail },
      replace: true,
    });
  };

  const onRespond = async (status) => {
    if (
      isSubmitting ||
      !token ||
      invitationData?.invitation.status !== "Pending"
    ) {
      return;
    }

    setIsSubmitting(true);
    try {
      await api.post(
        `/trip/${id}/invitations/${invitationId}/respond`,
        { token, status },
      );
      setInvitationData((current) => ({
        ...current,
        invitation: { ...current.invitation, status },
      }));
      toast.add({
        type: "success",
        message: `Invitation ${status.toLowerCase()}`,
      });

      if (status === "Accepted") {
        navigate(`/trips/${id}`, { replace: true });
      }
    } catch (error) {
      toast.add({
        type: "error",
        message:
          error.response?.data?.message ||
          error.message ||
          "Unable to respond to this invitation.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="mx-auto max-w-xl px-4 py-10 sm:px-6">
      <Card>
        <CardHeader>
          <CardTitle>Trip invitation</CardTitle>
          <CardDescription>
            Review the trip details and choose whether to join.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {!token ? (
            <div className="rounded-lg bg-red-50 p-4 text-sm text-red-700">
              This invitation link is missing its token.
            </div>
          ) : isLoading ? (
            <p className="py-6 text-center text-sm text-gray-500">
              Loading invitation...
            </p>
          ) : errorMessage ? (
            <div className="rounded-lg bg-red-50 p-4 text-sm text-red-700">
              <p>{errorMessage}</p>
              {requiresAccountSwitch && (
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={switchAccount}
                  >
                    Sign in
                  </Button>
                  {invitedEmail && (
                    <Button
                      type="button"
                      onClick={createInvitedAccount}
                    >
                      Create invited account
                    </Button>
                  )}
                </div>
              )}
            </div>
          ) : (
            <>
              <div className="rounded-xl bg-violet-50 p-5">
                <p className="text-sm text-violet-700">
                  Invited by {invitationData.trip.ownerName}
                </p>
                <h2 className="mt-1 text-xl font-semibold text-gray-900">
                  {invitationData.trip.title}
                </h2>
                <div className="mt-3 flex items-center gap-2 text-sm text-gray-600">
                  <CalendarDays className="size-4 text-violet-600" />
                  <span>
                    {new Date(
                      invitationData.trip.startDate,
                    ).toLocaleDateString()}{" "}
                    –{" "}
                    {new Date(
                      invitationData.trip.endDate,
                    ).toLocaleDateString()}
                  </span>
                </div>
                <p className="mt-2 text-sm text-gray-600">
                  Invitation sent to {invitationData.invitation.email}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <span className="text-sm text-gray-600">
                  Status:{" "}
                  <strong>{invitationData.invitation.status}</strong>
                </span>
                {invitationData.invitation.status === "Pending" ? (
                  <div className="flex gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      disabled={isSubmitting}
                      aria-busy={isSubmitting}
                      onClick={() => onRespond("Rejected")}
                    >
                      <X className="size-4" />
                      {isSubmitting ? "Responding..." : "Decline"}
                    </Button>
                    <Button
                      type="button"
                      disabled={isSubmitting}
                      aria-busy={isSubmitting}
                      onClick={() => onRespond("Accepted")}
                      className="bg-violet-700 hover:bg-violet-800"
                    >
                      <Check className="size-4" />
                      {isSubmitting ? "Accepting..." : "Accept Invitation"}
                    </Button>
                  </div>
                ) : (
                  <Link
                    to="/trips"
                    className="inline-flex h-8 items-center justify-center rounded-lg border px-3 text-sm font-medium hover:bg-gray-50"
                  >
                    Back to trips
                  </Link>
                )}
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </main>
  );
};

export default TripInvitation;
