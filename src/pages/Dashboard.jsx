import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  CalendarDays,
  Check,
  CircleDollarSign,
  Clock3,
  Compass,
  MapPin,
  Plus,
  Wallet,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { toast } from "../components/ui/toast";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

const parseTripDate = (value) => {
  if (!value) return null;

  const dateOnly =
    typeof value === "string" && value.match(/^(\d{4})-(\d{2})-(\d{2})/);
  const date = dateOnly
    ? new Date(
        Number(dateOnly[1]),
        Number(dateOnly[2]) - 1,
        Number(dateOnly[3]),
      )
    : new Date(value);

  return Number.isNaN(date.getTime()) ? null : date;
};

const getTripStatus = (trip, today) => {
  const startDate = parseTripDate(trip.startDate);
  const endDate = parseTripDate(trip.endDate);

  if (!startDate || !endDate) return "unknown";
  if (endDate < today) return "completed";
  if (startDate > today) return "upcoming";
  return "ongoing";
};

const statusStyles = {
  upcoming: "bg-sky-50 text-sky-700",
  ongoing: "bg-emerald-50 text-emerald-700",
  completed: "bg-slate-100 text-slate-600",
  unknown: "bg-slate-100 text-slate-600",
};

const statusLabels = {
  upcoming: "Upcoming",
  ongoing: "Ongoing",
  completed: "Completed",
  unknown: "Dates unavailable",
};

const Dashboard = () => {
  const navigate = useNavigate();
  const [trips, setTrips] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const response = await api.get("/trip");
        if (!Array.isArray(response.data)) {
          throw new Error("Unexpected trips response.");
        }
        setTrips(response.data);
      } catch (error) {
        toast.add({
          type: "error",
          message: error.message || "Could not load your trips.",
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchTrips();
  }, []);

  const {
    categorizedTrips,
    destinations,
    totalBudget,
    totalSpent,
    expenseBreakdown,
  } = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const categorized = trips.map((trip) => ({
      ...trip,
      status: getTripStatus(trip, today),
    }));

    const destinationMap = new Map();
    const expensesMap = new Map();

    categorized.forEach((trip) => {
      const tripDestinationKeys = new Set();
      (Array.isArray(trip.destinations) ? trip.destinations : []).forEach(
        (destination) => {
          const name =
            typeof destination === "string" ? destination.trim() : "";
          if (!name) return;

          const key = name.toLocaleLowerCase();
          if (tripDestinationKeys.has(key)) return;
          tripDestinationKeys.add(key);
          const existing = destinationMap.get(key);
          if (existing) {
            existing.tripCount += 1;
          } else {
            destinationMap.set(key, { name, tripCount: 1 });
          }
        },
      );

      (Array.isArray(trip.budget?.expenses)
        ? trip.budget.expenses
        : []
      ).forEach((expense) => {
        const name =
          typeof expense.name === "string" && expense.name.trim()
            ? expense.name.trim()
            : "Other";
        const amount = Number(expense.amount) || 0;
        expensesMap.set(name, (expensesMap.get(name) || 0) + amount);
      });
    });

    return {
      categorizedTrips: categorized.sort((first, second) => {
        const firstDate = parseTripDate(first.startDate)?.getTime() ?? 0;
        const secondDate = parseTripDate(second.startDate)?.getTime() ?? 0;
        return secondDate - firstDate;
      }),
      destinations: Array.from(destinationMap.values()).sort((a, b) =>
        a.name.localeCompare(b.name),
      ),
      totalBudget: trips.reduce(
        (sum, trip) => sum + (Number(trip.budget?.total) || 0),
        0,
      ),
      totalSpent: trips.reduce(
        (sum, trip) => sum + (Number(trip.budget?.spent) || 0),
        0,
      ),
      expenseBreakdown: Array.from(expensesMap, ([name, amount]) => ({
        name,
        amount,
      })).sort((a, b) => b.amount - a.amount),
    };
  }, [trips]);

  const tripCounts = categorizedTrips.reduce(
    (counts, trip) => {
      counts[trip.status] += 1;
      return counts;
    },
    { upcoming: 0, ongoing: 0, completed: 0, unknown: 0 },
  );
  const remainingBudget = totalBudget - totalSpent;
  const budgetProgress =
    totalBudget > 0 ? Math.min((totalSpent / totalBudget) * 100, 100) : 0;
  const maxExpenseAmount = Math.max(
    ...expenseBreakdown.map((expense) => expense.amount),
    0,
  );

  const summaryCards = [
    {
      label: "Total trips",
      value: trips.length,
      icon: Compass,
      iconClass: "bg-orange-50 text-orange-700",
      note: "Across all your journeys",
    },
    {
      label: "Upcoming",
      value: tripCounts.upcoming,
      icon: CalendarDays,
      iconClass: "bg-sky-50 text-sky-700",
      note: "Still on the horizon",
    },
    {
      label: "Ongoing",
      value: tripCounts.ongoing,
      icon: Clock3,
      iconClass: "bg-emerald-50 text-emerald-700",
      note: "Happening right now",
    },
    {
      label: "Completed",
      value: tripCounts.completed,
      icon: Check,
      iconClass: "bg-violet-50 text-violet-700",
      note: "Memories made",
    },
  ];

  return (
    <div className="min-h-full bg-[#f7f7f3] px-4 py-8 sm:px-8 lg:px-12 lg:py-10">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-sm font-semibold tracking-wide text-orange-700">
              YOUR TRAVEL SPACE
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Your travel dashboard
            </h1>
            <p className="mt-2 text-slate-500">
              Every journey, destination, and travel expense in one place.
            </p>
          </div>
          <Link
            to="/trips/add"
            className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-700 sm:self-auto"
          >
            <Plus size={18} />
            Plan a trip
          </Link>
        </header>

        <section
          aria-label="Trip overview"
          className="mb-8 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4"
        >
          {summaryCards.map(({ label, value, icon: Icon, iconClass, note }) => (
            <div
              key={label}
              className="rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5"
            >
              <div className="flex items-start justify-between gap-2">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${iconClass}`}
                >
                  <Icon size={19} />
                </span>
                <span className="hidden text-xs font-medium text-slate-400 sm:inline">
                  TRIPS
                </span>
              </div>
              <p className="mt-5 text-3xl font-semibold tracking-tight text-slate-900">
                {isLoading ? "—" : value}
              </p>
              <p className="mt-1 text-sm font-medium text-slate-700">{label}</p>
              <p className="mt-1 text-xs text-slate-500">{note}</p>
            </div>
          ))}
        </section>

        <div className="grid items-start gap-6 lg:grid-cols-2 lg:gap-8">
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6">
            <div className="mb-6 flex items-end justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-orange-700">
                  YOUR JOURNEYS
                </p>
                <h2 className="mt-1 text-xl font-semibold tracking-tight text-slate-900">
                  Trip timeline
                </h2>
              </div>
              <Link
                to="/trips"
                className="inline-flex items-center gap-1 text-sm font-semibold text-slate-600 transition hover:text-orange-700"
              >
                All trips
                <ArrowUpRight size={16} />
              </Link>
            </div>

            {isLoading ? (
              <p className="py-8 text-center text-sm text-slate-500">
                Loading your trips…
              </p>
            ) : categorizedTrips.length > 0 ? (
              <div className="relative">
                <div className="absolute bottom-5 left-[7px] top-5 w-px bg-slate-200" />
                <div className="space-y-5">
                  {categorizedTrips.map((trip) => {
                    const startDate = parseTripDate(trip.startDate);
                    const endDate = parseTripDate(trip.endDate);

                    return (
                      <article key={trip._id} className="relative pl-8">
                        <span
                          className={`absolute left-0 top-1.5 z-10 h-4 w-4 rounded-full border-[3px] border-white ${
                            trip.status === "ongoing"
                              ? "bg-emerald-500 ring-2 ring-emerald-100"
                              : trip.status === "completed"
                                ? "bg-slate-400"
                                : trip.status === "upcoming"
                                  ? "bg-orange-500"
                                  : "bg-slate-400"
                          }`}
                        />
                        <button
                          type="button"
                          onClick={() => navigate(`/trips/${trip._id}`)}
                          className="w-full rounded-xl border border-slate-100 bg-slate-50/70 p-4 text-left transition hover:border-orange-200 hover:bg-orange-50/40"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <h3 className="font-semibold text-slate-900">
                              {trip.title}
                            </h3>
                            <span
                              className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[trip.status]}`}
                            >
                              {statusLabels[trip.status]}
                            </span>
                          </div>
                          <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-500">
                            <CalendarDays size={14} />
                            {startDate
                              ? dateFormatter.format(startDate)
                              : "Date unavailable"}
                            {endDate && (
                              <>
                                <span aria-hidden="true">–</span>
                                {dateFormatter.format(endDate)}
                              </>
                            )}
                          </p>
                          {Array.isArray(trip.destinations) &&
                            trip.destinations.length > 0 && (
                              <p className="mt-2 flex items-start gap-1.5 text-sm text-slate-600">
                                <MapPin
                                  className="mt-0.5 shrink-0 text-orange-600"
                                  size={14}
                                />
                                <span>{trip.destinations.join(" · ")}</span>
                              </p>
                            )}
                          <p className="mt-3 text-xs font-medium text-slate-500">
                            Budget{" "}
                            <span className="text-slate-700">
                              {currency.format(Number(trip.budget?.total) || 0)}
                            </span>
                          </p>
                        </button>
                      </article>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-slate-300 px-5 py-10 text-center">
                <Compass className="mx-auto text-orange-600" size={28} />
                <h3 className="mt-3 font-semibold text-slate-900">
                  Your timeline is ready
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Create a trip and it will appear here.
                </p>
                <Link
                  to="/trips/add"
                  className="mt-4 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700"
                >
                  <Plus size={16} />
                  Create your first trip
                </Link>
              </div>
            )}
          </section>

          <div className="space-y-6">
            <section className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-orange-700">
                    EXPLORE
                  </p>
                  <h2 className="mt-1 text-xl font-semibold tracking-tight text-slate-900">
                    All destinations
                  </h2>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-700">
                  <MapPin size={19} />
                </span>
              </div>
              {isLoading ? (
                <p className="mt-5 text-sm text-slate-500">
                  Loading destinations…
                </p>
              ) : destinations.length > 0 ? (
                <div className="mt-5 flex flex-wrap gap-2">
                  {destinations.map((destination) => (
                    <span
                      key={destination.name.toLocaleLowerCase()}
                      className="inline-flex items-center gap-2 rounded-full border border-orange-100 bg-orange-50/70 px-3 py-2 text-sm text-slate-700"
                    >
                      <MapPin size={14} className="text-orange-700" />
                      {destination.name}
                      {destination.tripCount > 1 && (
                        <span className="rounded-full bg-white px-1.5 py-0.5 text-xs text-slate-500">
                          {destination.tripCount} trips
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="mt-5 text-sm text-slate-500">
                  Destinations from your trips will show up here.
                </p>
              )}
              {!isLoading && destinations.length > 0 && (
                <p className="mt-4 text-xs text-slate-500">
                  {destinations.length} unique{" "}
                  {destinations.length === 1 ? "destination" : "destinations"}{" "}
                  across your trips
                </p>
              )}
            </section>

            <section className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-orange-700">
                    MONEY MATTERS
                  </p>
                  <h2 className="mt-1 text-xl font-semibold tracking-tight text-slate-900">
                    Budget overview
                  </h2>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Wallet size={19} />
                </span>
              </div>
              {isLoading ? (
                <p className="mt-5 text-sm text-slate-500">
                  Loading your budget…
                </p>
              ) : (
                <>
                  <p className="mt-6 text-3xl font-semibold tracking-tight text-slate-900">
                    {currency.format(totalBudget)}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    Total planned budget
                  </p>
                  <div
                    className="mt-5 h-2.5 overflow-hidden rounded-full bg-slate-100"
                    role="progressbar"
                    aria-label="Total trip budget used"
                    aria-valuenow={Math.round(budgetProgress)}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <div
                      className="h-full rounded-full bg-orange-500 transition-all"
                      style={{ width: `${budgetProgress}%` }}
                    />
                  </div>
                  <div className="mt-2 flex justify-between text-xs text-slate-500">
                    <span>{Math.round(budgetProgress)}% spent</span>
                    <span>{currency.format(totalSpent)} spent</span>
                  </div>
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-slate-50 p-3.5">
                      <p className="text-xs text-slate-500">Spent so far</p>
                      <p className="mt-1 font-semibold text-slate-900">
                        {currency.format(totalSpent)}
                      </p>
                    </div>
                    <div className="rounded-xl bg-emerald-50/70 p-3.5">
                      <p className="text-xs text-slate-500">
                        {remainingBudget >= 0 ? "Remaining" : "Over budget"}
                      </p>
                      <p
                        className={`mt-1 font-semibold ${
                          remainingBudget >= 0
                            ? "text-emerald-800"
                            : "text-red-700"
                        }`}
                      >
                        {currency.format(Math.abs(remainingBudget))}
                      </p>
                    </div>
                  </div>
                </>
              )}
            </section>

            <section className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-orange-700">
                    SPENDING
                  </p>
                  <h2 className="mt-1 text-xl font-semibold tracking-tight text-slate-900">
                    Expense breakdown
                  </h2>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
                  <CircleDollarSign size={19} />
                </span>
              </div>
              {isLoading ? (
                <p className="mt-5 text-sm text-slate-500">Loading expenses…</p>
              ) : expenseBreakdown.length > 0 ? (
                <ul className="mt-5 space-y-4">
                  {expenseBreakdown.map((expense) => (
                    <li key={expense.name}>
                      <div className="mb-1.5 flex items-center justify-between gap-3 text-sm">
                        <span className="truncate font-medium text-slate-700">
                          {expense.name}
                        </span>
                        <span className="shrink-0 text-slate-600">
                          {currency.format(expense.amount)}
                        </span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-[#193b37]"
                          style={{
                            width: `${
                              maxExpenseAmount > 0
                                ? (expense.amount / maxExpenseAmount) * 100
                                : 0
                            }%`,
                          }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-5 rounded-xl bg-slate-50 px-4 py-5 text-center">
                  <Wallet className="mx-auto text-slate-400" size={22} />
                  <p className="mt-2 text-sm font-medium text-slate-700">
                    No expenses recorded yet
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Add trip expenses to see your spending breakdown.
                  </p>
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
