/* eslint-disable react-hooks/exhaustive-deps */
import React from "react";
import { useNavigate } from "react-router-dom";

import {
  BiBell,
  BiCreditCard,
  BiHeart,
  BiHelpCircle,
  BiMapPin,
  BiShield,
  BiShoppingBag,
  BiUser,
} from "react-icons/bi";

import FooterComponent from "../components/Footer.component";
import HeaderComponent from "../components/Header.component";
import BreadcrumbsComponent from "../components/Breadcrumbs.component";

import { ProfileContent } from "./profile-models/Profile.content";
import { OrdersContent } from "./profile-models/Order.content";
import { AddressesContent } from "./profile-models/Address.content";
import { WishlistContent } from "./profile-models/Wishlist.content";
import { PaymentContent } from "./profile-models/Payment.content";

import { useUser } from "../context/UserContext";
import type { User, UserAddress, UserProfile } from "../types/User.type";
import { IoMdInformationCircleOutline } from "react-icons/io";

import UserLogo from "../assets/images/user.svg";
import ToastComponent from "../components/Toast.component";
import { useMetaInformation } from "../context/MetaInformationContext";
import { isAuthorize } from "../util/Authorize.util";
import type { Order } from "../types/Order.type";
import { toast } from "react-toastify";
import { toastComponentOptions } from "../util/Toast.options";
import ServicesComponent from "../components/Services.component";

const navigationItems: {
  id: string;
  label: string;
  icon: React.ElementType;
  badge?: string;
}[] = [
  { id: "dashboard", label: "Dashboard", icon: BiUser },
  { id: "orders", label: "My Orders", icon: BiShoppingBag, badge: "3" },
  { id: "addresses", label: "Addresses", icon: BiMapPin },
  { id: "wishlist", label: "Wishlist", icon: BiHeart, badge: "12" },
  { id: "payment", label: "Payment Methods", icon: BiCreditCard },
  { id: "notifications", label: "Notifications", icon: BiBell },
  { id: "security", label: "Security", icon: BiShield },
  { id: "support", label: "Help & Support", icon: BiHelpCircle },
];

const ProfileView = () => {
  const navigate = useNavigate();

  const { user, userId, setUser } = useUser();
  const { cities, provinces } = useMetaInformation();

  const urlParams = new URLSearchParams(window.location.search);

  const [activeSection, setActiveSection] = React.useState<string>("dashboard");
  const [response, setResponseMessage] = React.useState<string>("");
  const [isLoading, setIsLoading] = React.useState<boolean>(false);
  const [isError, setIsError] = React.useState<boolean>(false);

  const [userProfile, setUserProfile] = React.useState<UserProfile | null>(
    null,
  );
  const [userAddresses, setUserAddresses] = React.useState<UserAddress[]>([]);
  const [orders, setOrders] = React.useState<Order[]>([]);

  const fetchData = async () => {
    if (isAuthorize()) {
      setIsLoading(true);
      await loadUserProfile();
      await loadUserAddresses();
      await loadRecentOrders();
      return;
    } else {
      navigate("/users/authenticate");
    }
  };

  React.useEffect(() => {
    fetchData();
    const selectedTab = urlParams.get("tab");
    if (selectedTab) setActiveSection(selectedTab || "dashboard");
  }, []);

  const loadUserProfile = async () => {
    await fetch(`/api/users/profile/${userId}`)
      .then((response) => {
        if (response.ok) return response.json();
        else throw new Error("Network response was not ok.");
      })
      .then((data) => {
        if (data.status) {
          const jsonData = JSON.parse(data.user) as UserProfile;
          setUserProfile(jsonData);

          const localJsonData: User = {
            id: jsonData.id,
            email: jsonData.email,
            firstName: jsonData.firstName,
            lastName: jsonData.lastName,
            createdAt: jsonData.createdAt,
            updatedAt: jsonData.updatedAt,
          };

          setUser(localJsonData, true);
        } else {
          setIsError(true);
          setResponseMessage(data.message);
        }
      })
      .catch(() => {
        setIsError(true);
        setResponseMessage(
          "Failed to fetch user profile. Please try again later.",
        );
      });
  };

  const loadUserAddresses = async () => {
    await fetch(`/api/users/addresses/${user?.id}`)
      .then((response) => {
        if (response.ok) return response.json();
        else throw new Error("Network response was not ok.");
      })
      .then((data) => {
        if (data.status) {
          setUserAddresses(data.addresses);
          setIsLoading(false);
        } else {
          setIsError(true);
          setResponseMessage(data.message);
          setIsLoading(false);
        }
      })
      .catch(() => {
        setIsError(true);
        setResponseMessage(
          "Failed to fetch user addresses. Please try again later.",
        );
        setIsLoading(false);
      });
  };

  const loadRecentOrders = async (): Promise<void> => {
    setIsLoading(true);
    await fetch(`/api/orders/${userId}/recent-orders`)
      .then((response) => response.json())
      .then((data) => {
        if (data.status) setOrders(data.orders);
        navigationItems.at(1)!.badge = data.orders.length.toString();
        return;
      })
      .catch(() => {
        toast.error("Failed to load recent orders.", toastComponentOptions);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const renderContent = () => {
    switch (activeSection) {
      case "dashboard":
        return (
          <ProfileContent
            user={userProfile}
            cities={cities}
            provinces={provinces}
            loadUserProfile={loadUserProfile}
            userInfoIsLoading={isLoading}
          />
        );
      case "orders":
        return <OrdersContent isLoading={isLoading} orders={orders} />;
      case "addresses":
        return (
          <AddressesContent
            addressList={userAddresses}
            setAddress={setUserAddresses}
            cityList={cities}
            provinceList={provinces}
          />
        );
      case "wishlist":
        return <WishlistContent />;
      case "payment":
        return <PaymentContent />;
    }
  };

  return (
    <>
      <HeaderComponent />
      <ToastComponent />

      <div className="min-h-screen">
        <header className="container mx-auto px-4 lg:px-8 py-4">
          <div className="mx-auto flex items-center justify-between">
            <h1 className="text-2xl font-inter-bold text-gray-900">
              My Account
            </h1>
            <button className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
              <BreadcrumbsComponent
                list={[{ label: "Home", href: "/" }, { label: "My Account" }]}
              />
            </button>
          </div>
        </header>

        {isError && response && (
          <div className="container mx-auto px-4 lg:px-8 py-4">
            {isError && (
              <p className="font-inter-regular text-[14px] inline-flex items-center gap-2 text-red-500">
                <IoMdInformationCircleOutline />
                {response}
              </p>
            )}
          </div>
        )}

        <div className="container mx-auto px-4 lg:px-8 text-end">
          <p className="font-inter-regular text-[13px] mt-2 text-gray-700 underline">
            Member since at{" "}
            {new Date(String(user?.createdAt)).toLocaleString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
              hour12: true,
            })}
          </p>
        </div>

        <div className="container mx-auto px-4 lg:px-8 py-4">
          <div className="flex gap-6">
            <aside className="w-70 hidden lg:block shrink-0">
              <div>
                {isLoading && (
                  <>
                    <div className="flex animate-pulse items-center space-x-2">
                      <div className="h-14 w-14 shrink-0 rounded-full bg-gray-200"></div>
                      <div className="flex flex-1 flex-col space-y-2 py-1">
                        <div className="h-4 w-3/4 rounded bg-gray-200"></div>
                        <div className="h-4 rounded bg-gray-200"></div>
                      </div>
                    </div>
                  </>
                )}

                <div className="flex flex-col gap-3 pb-4 mb-4 border-b border-gray-200">
                  <div className="font-inter-regular flex items-center gap-2">
                    {!isLoading && (
                      <>
                        <img
                          src={UserLogo}
                          className="w-11 h-11 rounded-full"
                        />
                        <div style={{ lineHeight: "19px" }}>
                          <h4 className="text-start text-[14px]">
                            {userProfile?.firstName}{" "}
                            {userProfile?.lastName}{" "}
                          </h4>
                          <p className="text-[13px] text-gray-500">
                            {userProfile?.email}
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                <nav className="space-y-1">
                  {navigationItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeSection === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setActiveSection(item.id);
                          navigate(`/users/profile?tab=${item.id}`);
                        }}
                        className={`w-full flex items-center cursor-pointer gap-3 px-3 py-3 rounded-lg transition-colors ${
                          isActive
                            ? "bg-gray-50 text-black"
                            : "text-gray-500 hover:bg-gray-50"
                        }`}
                      >
                        <Icon size={20} />
                        <span className="flex-1 text-left text-[14px] font-inter-medium">
                          {item.label}
                        </span>
                        {item.badge && (
                          <span className="bg-[#181818] text-white text-xs font-inter-regular inline-block px-2 py-0.5  rounded-full">
                            {item.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </nav>
              </div>
            </aside>

            <main className="flex-1">{renderContent()}</main>

            <div className="space-y-3">
              <div className="w-60 hidden lg:block">
                <div className="border border-gray-200 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">🎉</span>
                    <h3 className="font-inter-bold text-base text-gray-900">
                      Limited Offer
                    </h3>
                  </div>
                  <p className="font-inter-regular text-sm text-gray-600 mb-3">
                    Get exclusive 30% discount on your next purchase. Valid for
                    a limited time only!
                  </p>
                  <button className="bg-gradient-to-r from-gray-900 to-gray-800 text-white font-inter-semibold w-full py-2.5 rounded-lg text-[13px] hover:shadow-lg transition-shadow">
                    SHOP NOW
                  </button>
                </div>
              </div>

              <div className="w-60 hidden lg:block">
                <div className="border border-gray-200 bg-gradient-to-br from-blue-50 to-white p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">💡</span>
                    <h3 className="font-inter-bold text-base text-gray-900">
                      Pro Tips
                    </h3>
                  </div>
                  <p className="font-inter-regular text-sm text-gray-600 mb-3">
                    Discover insider tips to maximize your savings and get the
                    best deals on premium audio equipment.
                  </p>
                  <button className="bg-blue-600 text-white font-inter-semibold w-full py-2.5 rounded-lg text-[13px] hover:bg-blue-700 transition-colors">
                    LEARN MORE
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ServicesComponent />
      <FooterComponent />
    </>
  );
};

export default ProfileView;
