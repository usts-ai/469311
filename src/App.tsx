import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

const App: React.FC = () => {
  const [activeRole, setActiveRole] = useState<'client' | 'livreur' | 'partenaire'>('client');
  const [showSplash, setShowSplash] = useState(true);
  const [activeDelivery, setActiveDelivery] = useState<number | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  const deliveries = [
    { id: 1, from: 'Fort-de-France', to: 'Le Lamentin', status: 'En cours', price: '12?', distance: '8 km', time: '15 min' },
    { id: 2, from: 'Schoelcher', to: 'Case-Pilote', status: 'Disponible', price: '8?', distance: '5 km', time: '10 min' },
    { id: 3, from: 'Le Fran?ois', to: 'Saint-Esprit', status: 'Disponible', price: '15?', distance: '12 km', time: '20 min' },
  ];

  const stats = [
    { label: 'Livraisons', value: '1,247', icon: '??', color: 'from-blue-500 to-cyan-400' },
    { label: 'Livreurs actifs', value: '89', icon: '??', color: 'from-green-500 to-emerald-400' },
    { label: 'Satisfaction', value: '4.8/5', icon: '?', color: 'from-yellow-500 to-amber-400' },
    { label: '?conomie CO?', value: '2.5T', icon: '??', color: 'from-teal-500 to-green-400' },
  ];

  if (showSplash) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-blue-600 via-cyan-500 to-teal-400 flex items-center justify-center overflow-hidden">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center"
        >
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="text-8xl mb-6"
          >
            ??
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-6xl font-black text-white tracking-tight"
          >
            Chay?y
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-white text-xl mt-3 font-light"
          >
            Livraison collaborative
          </motion.p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header Mobile */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="bg-white/80 backdrop-blur-xl border-b border-slate-200 sticky top-0 z-50 shadow-sm"
      >
        <div className="px-4 py-4">
          <div className="flex items-center justify-between">
            <motion.div 
              className="flex items-center gap-2"
              whileTap={{ scale: 0.95 }}
            >
              <div className="text-3xl">??</div>
              <h1 className="text-2xl font-black bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                Chay?y
              </h1>
            </motion.div>
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="relative"
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white font-bold shadow-lg">
                JD
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white"></div>
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="px-4 pt-6 pb-8"
      >
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <h2 className="text-3xl font-black text-slate-800 mb-2">
            Bonjour Jean ! ??
          </h2>
          <p className="text-slate-600 text-lg">
            Pr?t pour une nouvelle livraison ?
          </p>
        </motion.div>

        {/* Role Selector */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex gap-2 mt-6 overflow-x-auto pb-2"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {[
            { id: 'client', label: 'Client', icon: '???', gradient: 'from-blue-500 to-cyan-400' },
            { id: 'livreur', label: 'Livreur', icon: '??', gradient: 'from-green-500 to-emerald-400' },
            { id: 'partenaire', label: 'Partenaire', icon: '??', gradient: 'from-purple-500 to-pink-400' },
          ].map((role) => (
            <motion.button
              key={role.id}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveRole(role.id as any)}
              className={`flex-1 min-w-[110px] px-4 py-3 rounded-2xl font-bold text-sm transition-all ${
                activeRole === role.id
                  ? `bg-gradient-to-r ${role.gradient} text-white shadow-lg`
                  : 'bg-white text-slate-700 shadow-sm'
              }`}
            >
              <div className="text-2xl mb-1">{role.icon}</div>
              {role.label}
            </motion.button>
          ))}
        </motion.div>
      </motion.section>

      {/* Stats Cards */}
      <motion.section
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="px-4 pb-6"
      >
        <div className="grid grid-cols-2 gap-3">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className={`bg-gradient-to-br ${stat.color} p-4 rounded-2xl shadow-lg text-white`}
            >
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-2xl font-black mb-1">{stat.value}</div>
              <div className="text-sm opacity-90">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Deliveries List */}
      <motion.section
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="px-4 pb-24"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-2xl font-black text-slate-800">
            Livraisons disponibles
          </h3>
          <motion.button
            whileTap={{ scale: 0.95 }}
            className="text-blue-600 font-bold text-sm"
          >
            Voir tout ?
          </motion.button>
        </div>

        <div className="space-y-3">
          <AnimatePresence>
            {deliveries.map((delivery, index) => (
              <motion.div
                key={delivery.id}
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 50, opacity: 0 }}
                transition={{ delay: index * 0.1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveDelivery(activeDelivery === delivery.id ? null : delivery.id)}
                className="bg-white rounded-3xl shadow-lg overflow-hidden"
              >
                <div className="p-5">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        <span className="font-bold text-slate-800">{delivery.from}</span>
                      </div>
                      <div className="flex items-center gap-2 ml-0.5">
                        <div className="w-1 h-8 border-l-2 border-dashed border-slate-300 ml-1"></div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <span className="font-bold text-slate-800">{delivery.to}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-black text-blue-600 mb-1">{delivery.price}</div>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        delivery.status === 'En cours' 
                          ? 'bg-orange-100 text-orange-600' 
                          : 'bg-green-100 text-green-600'
                      }`}>
                        {delivery.status}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-slate-600 mb-4">
                    <span className="flex items-center gap-1">
                      ?? {delivery.distance}
                    </span>
                    <span className="flex items-center gap-1">
                      ?? {delivery.time}
                    </span>
                  </div>

                  <motion.div
                    initial={false}
                    animate={{ height: activeDelivery === delivery.id ? 'auto' : 0 }}
                    className="overflow-hidden"
                  >
                    <div className="pt-4 border-t border-slate-100">
                      <div className="grid grid-cols-2 gap-2">
                        <motion.button
                          whileTap={{ scale: 0.95 }}
                          className="bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-bold py-3 rounded-xl"
                        >
                          Accepter
                        </motion.button>
                        <motion.button
                          whileTap={{ scale: 0.95 }}
                          className="bg-slate-100 text-slate-700 font-bold py-3 rounded-xl"
                        >
                          D?tails
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </motion.section>

      {/* Bottom Navigation */}
      <motion.nav
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ delay: 0.6 }}
        className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-slate-200 px-4 py-3 z-50"
      >
        <div className="flex items-center justify-around max-w-lg mx-auto">
          {[
            { icon: '??', label: 'Accueil', active: true },
            { icon: '??', label: 'Colis', active: false },
            { icon: '??', label: 'Carte', active: false },
            { icon: '??', label: 'Profil', active: false },
          ].map((item) => (
            <motion.button
              key={item.label}
              whileTap={{ scale: 0.9 }}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all ${
                item.active ? 'text-blue-600' : 'text-slate-400'
              }`}
            >
              <span className="text-2xl">{item.icon}</span>
              <span className="text-xs font-bold">{item.label}</span>
            </motion.button>
          ))}
        </div>
      </motion.nav>

      {/* Floating Action Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.8, type: 'spring', stiffness: 200 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-24 right-4 w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full shadow-2xl flex items-center justify-center text-3xl z-40"
      >
        ?
      </motion.button>
    </div>
  );
};

export default App;
