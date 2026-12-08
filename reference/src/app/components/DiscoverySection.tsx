import React, { useState, useRef } from 'react';
import { ProviderCard } from './ProviderCard';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { Button } from './ui/button';

const categories = [
  'All',
  'Barbershops',
  'Salons',
  'Massage',
  'Tattoo',
  'Fitness',
  'Pet Grooming',
  'Yoga',
  'Nails',
  'Spa',
  'Beauty',
  'Hair Styling',
  'Personal Training',
  'Therapy',
  'Wellness'
];

const providers = [
  {
    id: 1,
    name: "The Modern Barber Co.",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1754294437661-129b86f868ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBiYXJiZXJzaG9wJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzY3MDc5MjI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    profileImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=150",
    isPromoted: true,
    followers: 2847,
    saves: 1203,
    visits: 8921,
    distance: 0.8,
    category: 'Barbershops',
  },
  {
    id: 2,
    name: "Luxe Salon & Spa",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1681965823525-b684fb97e9fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzYWxvbiUyMGludGVyaW9yfGVufDF8fHx8MTc2NzA4MDY0Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    profileImage: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=150",
    isPromoted: true,
    followers: 3421,
    saves: 1876,
    visits: 12456,
    distance: 1.2,
    category: 'Salons',
  },
  {
    id: 3,
    name: "Serenity Massage Studio",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1595871151608-bc7abd1caca3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGElMjBtYXNzYWdlJTIwcm9vbXxlbnwxfHx8fDE3NjcxNDU2NTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    profileImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=150",
    isPromoted: false,
    followers: 1892,
    saves: 743,
    visits: 5632,
    distance: 2.5,
    category: 'Massage',
  },
  {
    id: 4,
    name: "Ink & Art Tattoo",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1659100057005-ed79c300f666?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YXR0b28lMjBzdHVkaW8lMjBpbnRlcmlvcnxlbnwxfHx8fDE3NjcwNTM2NTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    profileImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=150",
    isPromoted: true,
    followers: 4156,
    saves: 2341,
    visits: 15782,
    distance: 0.5,
    category: 'Tattoo',
  },
  {
    id: 5,
    name: "Elite Fitness Studio",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1756314355464-96764066ed21?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwZ3ltJTIwaW50ZXJpb3J8ZW58MXx8fHwxNjcxNDU2NTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    profileImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=150",
    isPromoted: false,
    followers: 2634,
    saves: 987,
    visits: 7234,
    distance: 1.8,
    category: 'Fitness',
  },
  {
    id: 6,
    name: "Pampered Pets Grooming",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1725419876939-f8f9987cf0d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXQlMjBncm9vbWluZyUyMHNhbG9ufGVufDF8fHx8MTc2NzE0NTY1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    profileImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=150",
    isPromoted: true,
    followers: 3089,
    saves: 1456,
    visits: 9871,
    distance: 3.2,
    category: 'Pet Grooming',
  },
  {
    id: 7,
    name: "Zen Yoga Studio",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1599447421321-1c96150f0f6b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwc3R1ZGlvJTIwaW50ZXJpb3J8ZW58MXx8fHwxNjcxNDg3Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    profileImage: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=150",
    isPromoted: true,
    followers: 1734,
    saves: 821,
    visits: 4567,
    distance: 2.1,
    category: 'Yoga',
  },
  {
    id: 8,
    name: "Polished Nail Bar",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1613457492120-4fcfbb7c3a5b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYWlsJTIwc2Fsb24lMjBtYW5pY3VyZXxlbnwxfHx8fDE3NjcwNzk3OTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    profileImage: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=150",
    isPromoted: true,
    followers: 2912,
    saves: 1334,
    visits: 8645,
    distance: 1.5,
    category: 'Nails',
  },
  // Additional Barbershops
  {
    id: 9,
    name: "Classic Cuts Barbershop",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1667539916671-b9e7039ccee5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJiZXJzaG9wJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzY3MDYxMzU5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    profileImage: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=150",
    isPromoted: false,
    followers: 1923,
    saves: 876,
    visits: 6543,
    distance: 1.4,
    category: 'Barbershops',
  },
  {
    id: 10,
    name: "Urban Edge Barbers",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1667539916671-b9e7039ccee5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJiZXJzaG9wJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzY3MDYxMzU5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    profileImage: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=150",
    isPromoted: true,
    followers: 3156,
    saves: 1543,
    visits: 9876,
    distance: 2.3,
    category: 'Barbershops',
  },
  // Additional Salons
  {
    id: 11,
    name: "Style & Grace Salon",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYWlyJTIwc2Fsb24lMjBzdHlsaW5nfGVufDF8fHx8MTc2NzA4ODQ5OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    profileImage: "https://images.unsplash.com/photo-1580489944761-15a19d654956?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=150",
    isPromoted: false,
    followers: 2456,
    saves: 1098,
    visits: 7654,
    distance: 1.7,
    category: 'Salons',
  },
  {
    id: 12,
    name: "Elegance Hair Studio",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYWlyJTIwc2Fsb24lMjBzdHlsaW5nfGVufDF8fHx8MTc2NzA4ODQ5OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    profileImage: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=150",
    isPromoted: true,
    followers: 4234,
    saves: 2109,
    visits: 13234,
    distance: 0.9,
    category: 'Salons',
  },
  // Additional Massage
  {
    id: 13,
    name: "Tranquil Touch Massage",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1737352777897-e22953991a32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGElMjBtYXNzYWdlJTIwdGhlcmFweXxlbnwxfHx8fDE3NjcwODAzNTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    profileImage: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=150",
    isPromoted: true,
    followers: 2145,
    saves: 967,
    visits: 6789,
    distance: 1.9,
    category: 'Massage',
  },
  {
    id: 14,
    name: "Healing Hands Therapy",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1737352777897-e22953991a32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGElMjBtYXNzYWdlJTIwdGhlcmFweXxlbnwxfHx8fDE3NjcwODAzNTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    profileImage: "https://images.unsplash.com/photo-1499952127939-9bbf5af6c51c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=150",
    isPromoted: false,
    followers: 1678,
    saves: 734,
    visits: 5432,
    distance: 2.8,
    category: 'Massage',
  },
  // Additional Tattoo
  {
    id: 15,
    name: "Rebel Ink Studio",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1753259789341-808371092e19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YXR0b28lMjBhcnRpc3QlMjBzdHVkaW98ZW58MXx8fHwxNzY3MTcyNTc2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    profileImage: "https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=150",
    isPromoted: true,
    followers: 3876,
    saves: 1987,
    visits: 14532,
    distance: 1.1,
    category: 'Tattoo',
  },
  {
    id: 16,
    name: "Skin Deep Tattoos",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1753259789341-808371092e19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YXR0b28lMjBhcnRpc3QlMjBzdHVkaW98ZW58MXx8fHwxNzY3MTcyNTc2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    profileImage: "https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=150",
    isPromoted: false,
    followers: 2987,
    saves: 1432,
    visits: 11234,
    distance: 3.5,
    category: 'Tattoo',
  },
  // Additional Fitness
  {
    id: 17,
    name: "PowerHouse Gym",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1632077804406-188472f1a810?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwZ3ltJTIwZXF1aXBtZW50fGVufDF8fHx8MTc2NzEzOTM3MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    profileImage: "https://images.unsplash.com/photo-1619380061814-58f03707f082?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=150",
    isPromoted: true,
    followers: 3567,
    saves: 1654,
    visits: 10987,
    distance: 0.6,
    category: 'Fitness',
  },
  {
    id: 18,
    name: "Peak Performance Training",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1632077804406-188472f1a810?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwZ3ltJTIwZXF1aXBtZW50fGVufDF8fHx8MTc2NzEzOTM3MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    profileImage: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=150",
    isPromoted: false,
    followers: 2789,
    saves: 1234,
    visits: 8976,
    distance: 2.4,
    category: 'Fitness',
  },
  // Additional Yoga
  {
    id: 19,
    name: "Flow Yoga Sanctuary",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1651077837628-52b3247550ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwc3R1ZGlvJTIwY2xhc3N8ZW58MXx8fHwxNzY3MTY2NzgxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    profileImage: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=150",
    isPromoted: true,
    followers: 2345,
    saves: 1087,
    visits: 7234,
    distance: 1.3,
    category: 'Yoga',
  },
  {
    id: 20,
    name: "Mindful Movement Studio",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1651077837628-52b3247550ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwc3R1ZGlvJTIwY2xhc3N8ZW58MXx8fHwxNzY3MTY2NzgxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    profileImage: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=150",
    isPromoted: false,
    followers: 1876,
    saves: 843,
    visits: 5789,
    distance: 2.7,
    category: 'Yoga',
  },
  // Additional Nails
  {
    id: 21,
    name: "Glamour Nails Spa",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1613457492120-4fcfbb7c3a5b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYWlsJTIwc2Fsb24lMjBtYW5pY3VyZXxlbnwxfHx8fDE3NjcwNzk3OTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    profileImage: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=150",
    isPromoted: true,
    followers: 3234,
    saves: 1567,
    visits: 9543,
    distance: 1.0,
    category: 'Nails',
  },
  {
    id: 22,
    name: "Nail Artistry",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1613457492120-4fcfbb7c3a5b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYWlsJTIwc2Fsb24lMjBtYW5pY3VyZXxlbnwxfHx8fDE3NjcwNzk3OTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    profileImage: "https://images.unsplash.com/photo-1524502397800-2eeaad7c3fe5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=150",
    isPromoted: false,
    followers: 2567,
    saves: 1198,
    visits: 7896,
    distance: 2.2,
    category: 'Nails',
  },
  // Additional Pet Grooming
  {
    id: 23,
    name: "Furry Friends Grooming",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1725419876939-f8f9987cf0d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXQlMjBncm9vbWluZyUyMHNhbG9ufGVufDF8fHx8MTc2NzE0NTY1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    profileImage: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=150",
    isPromoted: false,
    followers: 2234,
    saves: 1034,
    visits: 6987,
    distance: 1.6,
    category: 'Pet Grooming',
  },
  {
    id: 24,
    name: "Paws & Claws Spa",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1725419876939-f8f9987cf0d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXQlMjBncm9vbWluZyUyMHNhbG9ufGVufDF8fHx8MTc2NzE0NTY1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    profileImage: "https://images.unsplash.com/photo-1593104547489-5cfb3839a3b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=150",
    isPromoted: true,
    followers: 3456,
    saves: 1678,
    visits: 10234,
    distance: 2.9,
    category: 'Pet Grooming',
  },
  // Spa
  {
    id: 25,
    name: "Blissful Spa Retreat",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1760882206955-f4e8321cc9f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGElMjB3ZWxsbmVzcyUyMGNlbnRlcnxlbnwxfHx8fDE3NjcxNzI1Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    profileImage: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=150",
    isPromoted: true,
    followers: 4123,
    saves: 2234,
    visits: 15432,
    distance: 0.7,
    category: 'Spa',
  },
  {
    id: 26,
    name: "Serenity Day Spa",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1760882206955-f4e8321cc9f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGElMjB3ZWxsbmVzcyUyMGNlbnRlcnxlbnwxfHx8fDE3NjcxNzI1Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    profileImage: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=150",
    isPromoted: false,
    followers: 2987,
    saves: 1456,
    visits: 9234,
    distance: 2.0,
    category: 'Spa',
  },
  // Beauty
  {
    id: 27,
    name: "Radiance Beauty Studio",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1760038548850-bfc356d88b12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBzYWxvbiUyMHRyZWF0bWVudHxlbnwxfHx8fDE3NjcxMDk0Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    profileImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=150",
    isPromoted: true,
    followers: 3678,
    saves: 1876,
    visits: 12543,
    distance: 1.4,
    category: 'Beauty',
  },
  {
    id: 28,
    name: "Glow Beauty Bar",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1760038548850-bfc356d88b12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBzYWxvbiUyMHRyZWF0bWVudHxlbnwxfHx8fDE3NjcxMDk0Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    profileImage: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=150",
    isPromoted: false,
    followers: 2456,
    saves: 1123,
    visits: 7987,
    distance: 2.6,
    category: 'Beauty',
  },
  // Hair Styling
  {
    id: 29,
    name: "Trendsetters Hair Lounge",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYWlyJTIwc3R5bGlzdCUyMHNhbG9ufGVufDF8fHx8MTc2NzExOTg2NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    profileImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=150",
    isPromoted: true,
    followers: 4567,
    saves: 2345,
    visits: 16789,
    distance: 0.4,
    category: 'Hair Styling',
  },
  {
    id: 30,
    name: "The Hair Studio",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYWlyJTIwc3R5bGlzdCUyMHNhbG9ufGVufDF8fHx8MTc2NzExOTg2NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    profileImage: "https://images.unsplash.com/photo-1580489944761-15a19d654956?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=150",
    isPromoted: false,
    followers: 3234,
    saves: 1567,
    visits: 10876,
    distance: 1.8,
    category: 'Hair Styling',
  },
  // Personal Training
  {
    id: 31,
    name: "Transform Fitness Coaching",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1533560904424-a0c61dc306fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb25hbCUyMHRyYWluZXIlMjBneW18ZW58MXx8fHwxNzY3MTMxNjMyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    profileImage: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=150",
    isPromoted: true,
    followers: 2876,
    saves: 1345,
    visits: 8765,
    distance: 1.2,
    category: 'Personal Training',
  },
  {
    id: 32,
    name: "Elite Performance Training",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1533560904424-a0c61dc306fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb25hbCUyMHRyYWluZXIlMjBneW18ZW58MXx8fHwxNzY3MTMxNjMyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    profileImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=150",
    isPromoted: false,
    followers: 2123,
    saves: 987,
    visits: 6543,
    distance: 2.5,
    category: 'Personal Training',
  },
];

export function DiscoverySection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const categoryScrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 400;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
      setTimeout(checkScroll, 300);
    }
  };

  React.useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, []);

  // Filter providers based on selected category
  const filteredProviders = selectedCategory === 'All' 
    ? providers 
    : providers.filter(p => p.category === selectedCategory);

  // Split providers into two rows
  const row1 = filteredProviders.slice(0, Math.ceil(filteredProviders.length / 2));
  const row2 = filteredProviders.slice(Math.ceil(filteredProviders.length / 2));

  return (
    <section className="py-12 relative">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="mb-12">
          <h2 className="text-4xl tracking-tight mb-3">
            What's Trending
          </h2>
          <p className="text-muted-foreground mb-8">Top-rated spots people are booking right now</p>
          
          {/* Category Selector */}
          <div 
            ref={categoryScrollRef}
            className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide -mx-6 px-6"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-2 py-2 whitespace-nowrap transition-all flex-shrink-0 text-foreground/70 hover:text-foreground ${
                  selectedCategory === category
                    ? 'underline decoration-black dark:decoration-white decoration-[3px] underline-offset-8'
                    : ''
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
        
        <div className="relative group">
          {/* Navigation Buttons - Netflix Style */}
          {canScrollLeft && (
            <button
              onClick={() => scroll('left')}
              className="absolute -left-6 top-0 bottom-0 z-10 w-20 bg-background/95 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-start hover:bg-background"
            >
              <ChevronLeft className="w-10 h-32 text-foreground/80 hover:text-foreground hover:scale-110 transition-all duration-200" />
            </button>
          )}
          
          {canScrollRight && (
            <button
              onClick={() => scroll('right')}
              className="absolute -right-6 top-0 bottom-0 z-10 w-20 bg-background/95 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-end hover:bg-background"
            >
              <ChevronRight className="w-10 h-32 text-foreground/80 hover:text-foreground hover:scale-110 transition-all duration-200" />
            </button>
          )}

          {/* Scrolling Container */}
          <div
            ref={scrollRef}
            onScroll={checkScroll}
            className="overflow-x-auto pb-6 -mx-6 px-6 scrollbar-hide"
          >
            {filteredProviders.length > 0 ? (
              <div className="space-y-6">
                {/* Row 1 */}
                <div className="flex gap-6 min-w-min">
                  {row1.map((provider) => (
                    <ProviderCard key={provider.id} provider={provider} />
                  ))}
                </div>
                
                {/* Row 2 */}
                {row2.length > 0 && (
                  <div className="flex gap-6 min-w-min">
                    {row2.map((provider) => (
                      <ProviderCard key={provider.id} provider={provider} />
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No providers found in this category.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}