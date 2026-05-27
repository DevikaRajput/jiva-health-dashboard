import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Activity,
  Ambulance,
  Bell,
  CalendarDays,
  CreditCard,
  Edit3,
  Eye,
  FileText,
  HeartPulse,
  Home,
  LayoutDashboard,
  Menu,
  Package,
  Phone,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  UserRound,
  UsersRound,
  X,
} from "lucide-react";
import "./styles.css";

type Status = "Active" | "Inactive";
type Role = "Patient" | "Nurse";
type TabKey = "overview" | "orders" | "payments" | "family";

type FamilyMember = {
  id: string;
  name: string;
  relation: string;
  phone: string;
  dob: string;
};

type Order = {
  id: string;
  date: string;
  item: string;
  quantity: string;
  price: number;
  total: number;
  status: "Delivered" | "Pending" | "Cancelled" | "Out for delivery";
  address: string;
};

type Payment = {
  id: string;
  date: string;
  amount: number;
  method: "Card" | "UPI" | "Cash";
  status: "Paid" | "Pending" | "Failed";
};

type User = {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: Role;
  status: Status;
  prime: boolean;
  joined: string;
  lastActive: string;
  appointments: number;
  dob: string;
  gender: string;
  bloodGroup: string;
  spent: number;
  address: string;
  family: FamilyMember[];
  orders: Order[];
  payments: Payment[];
};

const initialUsers: User[] = [
  {
    id: "ID-01",
    name: "Alice Williams",
    email: "alice.williams@email.com",
    phone: "+91 98765 43210",
    role: "Patient",
    status: "Active",
    prime: true,
    joined: "12/15/2025",
    lastActive: "4/27/2026",
    appointments: 5,
    dob: "5/15/1990",
    gender: "Female",
    bloodGroup: "O+",
    spent: 24500,
    address: "Flat 301, Sunshine Apartments, MG Road, Mumbai, Maharashtra 400001, India",
    family: [
      { id: "F-01", name: "Rohan Williams", relation: "Husband", phone: "+91 98456 21098", dob: "2/18/1988" },
      { id: "F-02", name: "Tara Williams", relation: "Daughter", phone: "+91 98220 11111", dob: "8/09/2017" },
    ],
    orders: [
      {
        id: "ORD-01",
        date: "3/18/2026",
        item: "Paracetamol 500mg",
        quantity: "30 tablets",
        price: 45,
        total: 2250,
        status: "Delivered",
        address: "Flat 301, Sunshine Apartments, MG Road, Mumbai",
      },
      {
        id: "ORD-02",
        date: "3/22/2026",
        item: "Vitamin D3 Capsules",
        quantity: "2 strips",
        price: 320,
        total: 640,
        status: "Out for delivery",
        address: "Flat 301, Sunshine Apartments, MG Road, Mumbai",
      },
    ],
    payments: [
      { id: "PAY-901", date: "3/18/2026", amount: 2250, method: "UPI", status: "Paid" },
      { id: "PAY-902", date: "3/22/2026", amount: 640, method: "Card", status: "Pending" },
    ],
  },
  {
    id: "ID-02",
    name: "Eva Lopez",
    email: "eva.lopez@email.com",
    phone: "+1 (555) 555-5555",
    role: "Nurse",
    status: "Active",
    prime: false,
    joined: "7/18/2025",
    lastActive: "4/18/2026",
    appointments: 8,
    dob: "3/12/1994",
    gender: "Female",
    bloodGroup: "A+",
    spent: 18300,
    address: "24 Lake View Road, Pune, Maharashtra",
    family: [{ id: "F-03", name: "Mario Lopez", relation: "Brother", phone: "+1 (555) 777-5555", dob: "1/09/1991" }],
    orders: [
      { id: "ORD-03", date: "2/14/2026", item: "Digital Thermometer", quantity: "1 unit", price: 599, total: 599, status: "Delivered", address: "24 Lake View Road, Pune" },
    ],
    payments: [{ id: "PAY-903", date: "2/14/2026", amount: 599, method: "Card", status: "Paid" }],
  },
  {
    id: "ID-03",
    name: "Cecilia Smith",
    email: "cecilia.smith@email.com",
    phone: "+1 (555) 333-3333",
    role: "Patient",
    status: "Inactive",
    prime: false,
    joined: "2/24/2025",
    lastActive: "3/10/2026",
    appointments: 5,
    dob: "11/04/1986",
    gender: "Female",
    bloodGroup: "B+",
    spent: 9800,
    address: "77 Green Park, Delhi",
    family: [],
    orders: [
      { id: "ORD-04", date: "1/02/2026", item: "Glucose Test Strips", quantity: "50 strips", price: 780, total: 780, status: "Cancelled", address: "77 Green Park, Delhi" },
    ],
    payments: [{ id: "PAY-904", date: "1/02/2026", amount: 780, method: "Cash", status: "Failed" }],
  },
  {
    id: "ID-04",
    name: "David Kim",
    email: "david.kim@hospital.org",
    phone: "+1 (555) 444-4444",
    role: "Nurse",
    status: "Active",
    prime: true,
    joined: "1/03/2025",
    lastActive: "4/25/2026",
    appointments: 30,
    dob: "9/29/1982",
    gender: "Male",
    bloodGroup: "AB+",
    spent: 31200,
    address: "12 Care Street, Bengaluru, Karnataka",
    family: [{ id: "F-04", name: "Nina Kim", relation: "Spouse", phone: "+1 (555) 989-1010", dob: "4/20/1985" }],
    orders: [
      { id: "ORD-05", date: "4/01/2026", item: "Omega 3 Softgel", quantity: "60 capsules", price: 1250, total: 1250, status: "Pending", address: "12 Care Street, Bengaluru" },
    ],
    payments: [{ id: "PAY-905", date: "4/01/2026", amount: 1250, method: "UPI", status: "Pending" }],
  },
];

const navItems = [
  ["Dashboard", LayoutDashboard],
  ["Organization", UsersRound],
  ["User Management", UserRound],
  ["Services", ShieldCheck],
  ["Consultation", HeartPulse],
  ["Lab Test Booking", Activity],
  ["Medicine Orders", ShoppingBag],
  ["Ambulance booking", Ambulance],
  ["Report", FileText],
  ["Setting", Settings],
] as const;

function currency(value: number) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 }).format(value);
}

function initials(name: string) {
  return name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase();
}

function App() {
  const [users, setUsers] = useState(initialUsers);
  const [selectedId, setSelectedId] = useState(initialUsers[0].id);
  const [statusFilter, setStatusFilter] = useState<"All" | Status>("All");
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<TabKey>("overview");
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [modal, setModal] = useState<"user" | "family" | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const selectedUser = users.find((user) => user.id === selectedId) ?? users[0];
  const selectedOrder = selectedUser.orders.find((order) => order.id === selectedOrderId) ?? selectedUser.orders[0];

  const filteredUsers = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return users.filter((user) => {
      const matchesText = [user.name, user.email, user.phone].some((item) => item.toLowerCase().includes(normalized));
      const matchesStatus = statusFilter === "All" || user.status === statusFilter;
      return matchesText && matchesStatus;
    });
  }, [query, statusFilter, users]);

  const summary = useMemo(
    () => ({
      total: users.length,
      prime: users.filter((user) => user.prime).length,
      nonPrime: users.filter((user) => !user.prime).length,
      family: users.reduce((sum, user) => sum + user.family.length, 0),
    }),
    [users],
  );

  function updateSelected(patch: Partial<User>) {
    setUsers((current) => current.map((user) => (user.id === selectedUser.id ? { ...user, ...patch } : user)));
  }

  function addFamilyMember() {
    const member: FamilyMember = {
      id: `F-${Date.now().toString().slice(-4)}`,
      name: "New Family Member",
      relation: "Parent",
      phone: "+91 90000 00000",
      dob: "1/01/1975",
    };
    updateSelected({ family: [...selectedUser.family, member] });
    setModal(null);
    setTab("family");
  }

  function addUser() {
    const newUser: User = {
      ...initialUsers[1],
      id: `ID-${String(users.length + 1).padStart(2, "0")}`,
      name: "Arjun Mehta",
      email: "arjun.mehta@email.com",
      phone: "+91 91234 56789",
      status: "Active",
      prime: false,
      appointments: 0,
      family: [],
      orders: [],
      payments: [],
      spent: 0,
    };
    setUsers((current) => [...current, newUser]);
    setSelectedId(newUser.id);
    setModal(null);
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="brand">
          <span>Jiva</span>
          <small>Health</small>
        </div>
        <nav>
          {navItems.map(([label, Icon]) => (
            <button key={label} className={label === "User Management" ? "active" : ""}>
              <Icon size={17} />
              {label}
            </button>
          ))}
        </nav>
        <div className="admin-card">
          <div className="avatar small">AD</div>
          <div>
            <strong>Admin User</strong>
            <span>admin@jivahealth.com</span>
          </div>
        </div>
      </aside>

      <main className="workspace">
        <header className="topbar">
          <button className="icon-button menu-button" onClick={() => setSidebarOpen(!sidebarOpen)} aria-label="Toggle navigation">
            <Menu size={19} />
          </button>
          <div className="top-search">
            <Search size={16} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search" />
          </div>
          <button className="icon-button" aria-label="Call">
            <Phone size={16} />
          </button>
          <button className="icon-button notification" aria-label="Notifications">
            <Bell size={16} />
          </button>
          <div className="avatar small">AD</div>
        </header>

        <section className="dashboard">
          <div className="page-title">
            <div>
              <p>User Management</p>
              <h1>{tab === "overview" && !selectedOrderId ? "User Management" : selectedUser.name}</h1>
              <span>Manage user accounts and permissions</span>
            </div>
            <button className="primary dark" onClick={() => setModal("user")}>
              <Plus size={16} />
              Add User
            </button>
          </div>

          <UserList
            users={filteredUsers}
            summary={summary}
            query={query}
            statusFilter={statusFilter}
            onQuery={setQuery}
            onStatus={setStatusFilter}
            onSelect={(id) => {
              setSelectedId(id);
              setSelectedOrderId(null);
              setTab("overview");
            }}
            onPrime={(id) => setUsers((current) => current.map((user) => (user.id === id ? { ...user, prime: true } : user)))}
          />

          <UserDetail
            user={selectedUser}
            tab={tab}
            selectedOrder={selectedOrder}
            selectedOrderId={selectedOrderId}
            onTab={(nextTab) => {
              setTab(nextTab);
              if (nextTab !== "orders") setSelectedOrderId(null);
            }}
            onOrder={(orderId) => {
              setTab("orders");
              setSelectedOrderId(orderId);
            }}
            onBackOrder={() => setSelectedOrderId(null)}
            onPrime={() => updateSelected({ prime: true })}
            onStatus={() => updateSelected({ status: selectedUser.status === "Active" ? "Inactive" : "Active" })}
            onAddFamily={() => setModal("family")}
            onDeleteFamily={(id) => updateSelected({ family: selectedUser.family.filter((member) => member.id !== id) })}
          />
        </section>
      </main>

      {modal && (
        <Modal title={modal === "user" ? "Add New User" : "Add Family Member"} onClose={() => setModal(null)}>
          <FormGrid />
          <div className="modal-actions">
            <button className="ghost" onClick={() => setModal(null)}>Cancel</button>
            <button className="primary dark" onClick={modal === "user" ? addUser : addFamilyMember}>
              {modal === "user" ? "Add User" : "Add Member"}
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}

type UserListProps = {
  users: User[];
  summary: { total: number; prime: number; nonPrime: number; family: number };
  query: string;
  statusFilter: "All" | Status;
  onQuery: (value: string) => void;
  onStatus: (value: "All" | Status) => void;
  onSelect: (id: string) => void;
  onPrime: (id: string) => void;
};

function UserList({ users, summary, query, statusFilter, onQuery, onStatus, onSelect, onPrime }: UserListProps) {
  return (
    <section className="panel user-list-panel">
      <div className="stats-grid">
        <Stat title="Total User" value={summary.total} />
        <Stat title="Prime User" value={summary.prime} accent />
        <Stat title="Non-Prime User" value={summary.nonPrime} />
        <Stat title="Total family members" value={summary.family} accent />
      </div>

      <div className="filters">
        <label className="field search-field">
          <Search size={16} />
          <input value={query} onChange={(event) => onQuery(event.target.value)} placeholder="Search by name, doctor, or specialty..." />
        </label>
        <select value={statusFilter} onChange={(event) => onStatus(event.target.value as "All" | Status)}>
          <option>All</option>
          <option>Active</option>
          <option>Inactive</option>
        </select>
        <select defaultValue="All Role">
          <option>All Role</option>
          <option>Patient</option>
          <option>Nurse</option>
        </select>
      </div>

      <div className="table-list">
        {users.map((user) => (
          <article className="user-row" key={user.id}>
            <div className="avatar">{initials(user.name)}</div>
            <div className="user-main">
              <strong>{user.name}</strong>
              <span>{user.role}</span>
              <small>{user.prime ? "Prime User" : "Normal User"}</small>
            </div>
            <InfoLine label="Email" value={user.email} />
            <InfoLine label="Phone" value={user.phone} />
            <InfoLine label="Joined" value={user.joined} />
            <InfoLine label="Last Active" value={user.lastActive} />
            <InfoLine label="Appointments" value={String(user.appointments)} highlight />
            <button className="primary" onClick={() => onPrime(user.id)}>Upgrade to Prime</button>
            <button className="plain-action" onClick={() => onSelect(user.id)}><Eye size={15} />View</button>
            <button className="plain-action"><Edit3 size={15} />Edit</button>
          </article>
        ))}
      </div>
    </section>
  );
}

function UserDetail({
  user,
  tab,
  selectedOrder,
  selectedOrderId,
  onTab,
  onOrder,
  onBackOrder,
  onPrime,
  onStatus,
  onAddFamily,
  onDeleteFamily,
}: {
  user: User;
  tab: TabKey;
  selectedOrder: Order;
  selectedOrderId: string | null;
  onTab: (tab: TabKey) => void;
  onOrder: (id: string) => void;
  onBackOrder: () => void;
  onPrime: () => void;
  onStatus: () => void;
  onAddFamily: () => void;
  onDeleteFamily: (id: string) => void;
}) {
  return (
    <section className="detail-panel">
      <button className="back-link" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Back to User Management</button>
      <div className="profile-head">
        <div className="avatar large">{initials(user.name)}</div>
        <div className="profile-copy">
          <h2>{user.name}</h2>
          <div className="profile-meta">
            <StatusBadge status={user.status} />
            <span>{user.role}</span>
            <span>{user.prime ? "Prime User" : "Normal User"}</span>
            <span>{user.id}</span>
          </div>
          <small>Joined {user.joined} / Last active {user.lastActive}</small>
        </div>
        <div className="profile-actions">
          <button className="primary" onClick={onPrime}><ShieldCheck size={16} />Upgrade to Prime</button>
          <button className="status-toggle" onClick={onStatus}>{user.status}</button>
        </div>
      </div>

      <div className="metric-grid">
        <Metric title="Total Orders" value={user.orders.length} icon={<Package size={20} />} />
        <Metric title="Total Booking & Appointment" value={user.appointments} icon={<HeartPulse size={20} />} />
        <Metric title="Total Family Member" value={user.family.length} icon={<UsersRound size={20} />} />
        <Metric title="Total Spent" value={currency(user.spent)} icon={<CreditCard size={20} />} />
      </div>

      <div className="tabs">
        <button className={tab === "overview" ? "active" : ""} onClick={() => onTab("overview")}>Overview</button>
        <button className={tab === "orders" ? "active" : ""} onClick={() => onTab("orders")}>Orders & Bookings</button>
        <button className={tab === "payments" ? "active" : ""} onClick={() => onTab("payments")}>Payments</button>
        <button className={tab === "family" ? "active" : ""} onClick={() => onTab("family")}>Family Members</button>
      </div>

      {tab === "overview" && <Overview user={user} />}
      {tab === "orders" && (selectedOrderId ? <OrderDetail order={selectedOrder} onBack={onBackOrder} /> : <Orders orders={user.orders} onOrder={onOrder} />)}
      {tab === "payments" && <Payments payments={user.payments} />}
      {tab === "family" && <Family members={user.family} onAdd={onAddFamily} onDelete={onDeleteFamily} />}
    </section>
  );
}

function Overview({ user }: { user: User }) {
  return (
    <div className="content-grid">
      <section className="panel">
        <PanelTitle title="Personal Information" action="Edit" />
        <dl className="info-grid">
          <InfoItem label="Email" value={user.email} />
          <InfoItem label="Phone" value={user.phone} />
          <InfoItem label="Date of Birth" value={user.dob} />
          <InfoItem label="Gender" value={user.gender} />
          <InfoItem label="Blood Group" value={user.bloodGroup} />
        </dl>
      </section>
      <section className="panel">
        <PanelTitle title="Addresses" action="Add" />
        {[0, 1].map((item) => (
          <div className="address-card" key={item}>
            <Home size={18} />
            <div>
              <strong>Home <span>Default</span></strong>
              <p>{user.address}</p>
            </div>
            <Edit3 size={15} />
            <Trash2 size={15} className="danger" />
          </div>
        ))}
      </section>
    </div>
  );
}

function Orders({ orders, onOrder }: { orders: Order[]; onOrder: (id: string) => void }) {
  return (
    <section className="panel">
      <PanelTitle title="Order History" />
      {orders.length === 0 ? <EmptyState label="No orders yet" /> : orders.map((order) => (
        <button className="history-row" key={order.id} onClick={() => onOrder(order.id)}>
          <Package size={18} />
          <div>
            <strong>{order.id}</strong>
            <span>{order.item} - {order.quantity}</span>
            <small>{order.date}</small>
          </div>
          <b>{currency(order.total)}</b>
          <StatusPill status={order.status} />
          <Trash2 size={15} className="danger" />
        </button>
      ))}
    </section>
  );
}

function OrderDetail({ order, onBack }: { order: Order; onBack: () => void }) {
  return (
    <section className="panel order-detail">
      <button className="back-link" onClick={onBack}>Back to order history</button>
      <PanelTitle title={`Order Detail ${order.id}`} />
      <div className="order-detail-grid">
        <InfoItem label="Medicine Name" value={order.item} />
        <InfoItem label="Quantity" value={order.quantity} />
        <InfoItem label="Unit Price" value={currency(order.price)} />
        <InfoItem label="Total Amount" value={currency(order.total)} />
        <InfoItem label="Delivery Status" value={order.status} />
        <InfoItem label="Shipping Address" value={order.address} />
        <InfoItem label="Payment Method" value="UPI" />
        <InfoItem label="Payment Status" value="Paid" />
      </div>
    </section>
  );
}

function Payments({ payments }: { payments: Payment[] }) {
  return (
    <section className="panel">
      <PanelTitle title="Payment History" />
      {payments.length === 0 ? <EmptyState label="No payments yet" /> : payments.map((payment) => (
        <div className="history-row" key={payment.id}>
          <CreditCard size={18} />
          <div>
            <strong>{payment.id}</strong>
            <span>{payment.method}</span>
            <small>{payment.date}</small>
          </div>
          <b>{currency(payment.amount)}</b>
          <StatusPill status={payment.status} />
        </div>
      ))}
    </section>
  );
}

function Family({ members, onAdd, onDelete }: { members: FamilyMember[]; onAdd: () => void; onDelete: (id: string) => void }) {
  return (
    <section className="panel">
      <PanelTitle title="Family Members" action="Add Member" onAction={onAdd} />
      {members.length === 0 ? <EmptyState label="No family members added" /> : members.map((member) => (
        <div className="history-row" key={member.id}>
          <div className="avatar small">{initials(member.name)}</div>
          <div>
            <strong>{member.name}</strong>
            <span>{member.relation}</span>
            <small>{member.phone} / DOB {member.dob}</small>
          </div>
          <button className="plain-action"><Edit3 size={15} />Edit</button>
          <button className="plain-action danger-text" onClick={() => onDelete(member.id)}><Trash2 size={15} />Delete</button>
        </div>
      ))}
    </section>
  );
}

function Stat({ title, value, accent = false }: { title: string; value: number; accent?: boolean }) {
  return (
    <div className="stat-card">
      <span>{title}</span>
      <strong className={accent ? "green-number" : ""}>{value}</strong>
    </div>
  );
}

function Metric({ title, value, icon }: { title: string; value: number | string; icon: React.ReactNode }) {
  return (
    <div className="metric-card">
      <div>
        <span>{title}</span>
        <strong>{value}</strong>
      </div>
      <i>{icon}</i>
    </div>
  );
}

function InfoLine({ label, value, highlight = false }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="info-line">
      <span>{label}</span>
      <strong className={highlight ? "green-number" : ""}>{value}</strong>
    </div>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

function StatusBadge({ status }: { status: Status }) {
  return <span className={`status-badge ${status.toLowerCase()}`}>{status}</span>;
}

function StatusPill({ status }: { status: string }) {
  return <span className={`status-pill ${status.toLowerCase().replaceAll(" ", "-")}`}>{status}</span>;
}

function PanelTitle({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  return (
    <div className="panel-title">
      <h3>{title}</h3>
      {action && <button className="plain-action" onClick={onAction}><Plus size={15} />{action}</button>}
    </div>
  );
}

function EmptyState({ label }: { label: string }) {
  return <div className="empty-state">{label}</div>;
}

function Modal({ title, children, onClose }: { title: string; children: React.ReactNode; onClose: () => void }) {
  return (
    <div className="modal-backdrop">
      <div className="modal">
        <div className="modal-head">
          <div>
            <h2>{title}</h2>
            <p>Create a new account with role and preferences</p>
          </div>
          <button className="icon-button" onClick={onClose} aria-label="Close">
            <X size={17} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function FormGrid() {
  const fields = ["Full Name", "Email", "Phone Number", "Date of Birth", "Gender", "Blood Group", "Address", "City", "State", "Country"];
  return (
    <div className="form-grid">
      {fields.map((field) => (
        <label key={field} className={field === "Address" ? "wide" : ""}>
          {field}
          <input placeholder={field === "Address" ? "House/Flat No, Building Name, Street" : field} />
        </label>
      ))}
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
