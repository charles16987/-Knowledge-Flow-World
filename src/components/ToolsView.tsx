import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, useParams, useNavigate } from 'react-router-dom';
import { 
  Hammer, 
  Construction, 
  Database, 
  Calculator, 
  Layers, 
  Coins, 
  HelpCircle, 
  Check, 
  RefreshCw, 
  ArrowRight,
  Info,
  Calendar,
  Clock,
  Eye,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  Search,
  BookOpen,
  TrendingUp,
  Award
} from 'lucide-react';

type ToolTab = 'cement' | 'brick' | 'steel' | 'mix' | 'building' | 'borewell';

// Directory metadata for all available tools
export const TOOLS_DATA = [
  {
    id: 'cement' as ToolTab,
    title: 'Cement, Sand & Aggregate Slab Estimator',
    category: 'Materials',
    image: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&q=80&w=600',
    excerpt: 'Calculate exact cement bags, sand volume in cubic feet or tonnes, coarse aggregates, and water required for RCC slabs and plastering projects.',
    author: {
      name: 'Charles',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150',
      role: 'Senior Structural Engineer & Estimator'
    },
    publishDate: 'July 5, 2026',
    readingTime: 4,
    viewCount: 1450,
    commentCount: 22,
    formula: 'Dry Volume = Wet Volume × 1.54',
    specs: ['IS 456 Compliant', 'Supports Metric & Imperial', 'Wastage factored']
  },
  {
    id: 'brick' as ToolTab,
    title: 'Brick Count & Mortar Mix Calculator',
    category: 'Masonry',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=600',
    excerpt: 'Determine total brick count with modular sizes, mortar joint spacing, wastage buffers, cement bags, and sand required to raise brick masonry walls.',
    author: {
      name: 'Charles',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150',
      role: 'Senior Quantity Surveyor'
    },
    publishDate: 'June 28, 2026',
    readingTime: 3,
    viewCount: 1120,
    commentCount: 15,
    formula: 'Total Bricks = Wall Vol / Single Brick Vol with joint',
    specs: ['Modular & Non-modular sizes', 'Shrinkage loss factored', 'Adjustable joint thickness']
  },
  {
    id: 'steel' as ToolTab,
    title: 'Reinforcement Steel Bar Weight Calculator',
    category: 'Reinforcement',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=600',
    excerpt: 'Instantly calculate the unit weight and total weight in kg, metric tons, or lbs for structural TMT steel bars based on diameter and length specifications.',
    author: {
      name: 'Charles',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150',
      role: 'Structural Engineering Consultant'
    },
    publishDate: 'June 14, 2026',
    readingTime: 3,
    viewCount: 1560,
    commentCount: 19,
    formula: 'Unit Weight = (D² / 162) kg/m',
    specs: ['Standard diameter presets', 'Total steel inventory logging', 'Multi-unit length conversions']
  },
  {
    id: 'mix' as ToolTab,
    title: 'Concrete Mix Proportioning Engine',
    category: 'Recipes',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=600',
    excerpt: 'Determine precise batch portions of cement, fine sand, coarse aggregate, and water for nominal concrete grades M5 to M25 (IS-456 standards).',
    author: {
      name: 'Charles',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150',
      role: 'Concrete Technologist'
    },
    publishDate: 'May 30, 2026',
    readingTime: 5,
    viewCount: 1980,
    commentCount: 34,
    formula: 'M20 Nominal Ratio = 1 : 1.5 : 3',
    specs: ['Nominal grade specification', 'Total volumetric dry requirements', 'Water cement ratio suggestions']
  },
  {
    id: 'building' as ToolTab,
    title: 'Building Construction Cost Estimator',
    category: 'Costing',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=600',
    excerpt: 'Estimate standard, premium, budget, or luxury home construction costs per square foot with a 9-part structural raw material percentage breakdown.',
    author: {
      name: 'Charles',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150',
      role: 'Civil Estimator & Valuer'
    },
    publishDate: 'May 22, 2026',
    readingTime: 5,
    viewCount: 2450,
    commentCount: 42,
    formula: 'Total Cost = Built-up Area × Rate',
    specs: ['Luxury, Premium, Budget settings', 'Regional city tier weighting', 'Sub-material cost percentages']
  },
  {
    id: 'borewell' as ToolTab,
    title: 'Borewell Drilling & Pump Cost Estimator',
    category: 'Costing',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=600',
    excerpt: 'Calculate comprehensive borewell drilling costs, PVC casing pipe lengths, flushing service rates, and submersible pump horsepower specifications.',
    author: {
      name: 'Charles',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150',
      role: 'Groundwater Hydrologist'
    },
    publishDate: 'April 10, 2026',
    readingTime: 4,
    viewCount: 940,
    commentCount: 11,
    formula: 'Drilling Cost = Depth (ft) × Sliding Rate',
    specs: ['Depth-wise sliding scale pricing', 'PVC vs MS steel casing rates', 'Soil/Strata hard granite factors']
  }
];

export type CurrencyType = 'INR' | 'USD' | 'GBP' | 'EUR' | 'AUD' | 'CAD' | 'AED' | 'ZAR' | 'SGD' | 'JPY';

export const USD_CONVERSION_RATES: Record<CurrencyType, { symbol: string; rate: number; label: string }> = {
  USD: { symbol: '$', rate: 1.0, label: 'United States (USD)' },
  INR: { symbol: '₹', rate: 83.5, label: 'India (INR)' },
  GBP: { symbol: '£', rate: 0.78, label: 'United Kingdom (GBP)' },
  EUR: { symbol: '€', rate: 0.92, label: 'Eurozone (EUR)' },
  AUD: { symbol: 'A$', rate: 1.50, label: 'Australia (AUD)' },
  CAD: { symbol: 'C$', rate: 1.36, label: 'Canada (CAD)' },
  AED: { symbol: 'د.إ', rate: 3.67, label: 'United Arab Emirates (AED)' },
  ZAR: { symbol: 'R', rate: 18.20, label: 'South Africa (ZAR)' },
  SGD: { symbol: 'S$', rate: 1.35, label: 'Singapore (SGD)' },
  JPY: { symbol: '¥', rate: 158.00, label: 'Japan (JPY)' }
};

export default function ToolsView() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedToolId = useMemo(() => {
    if (id && ['cement', 'brick', 'steel', 'mix', 'building', 'borewell'].includes(id)) {
      return id as ToolTab;
    }
    return null;
  }, [id]);

  const selectedCategory = searchParams.get('category') || null;
  const searchQuery = searchParams.get('search') || '';

  const selectTool = (tool: ToolTab | null) => {
    const cleanParams = new URLSearchParams(searchParams);
    // Remove search/category queries when selecting a single tool to keep clean URL, or preserve them. 
    // Let's preserve for custom filter back navigation but keep url beautiful.
    const queryStr = cleanParams.toString() ? `?${cleanParams.toString()}` : '';
    if (tool) {
      navigate(`/tools/${tool}${queryStr}`);
    } else {
      navigate(`/tools${queryStr}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeTab = selectedToolId || 'cement';
  const [currency, setCurrency] = useState<CurrencyType>('INR');

  // --- 1. Cement Calculator State ---
  const [cementMode, setCementMode] = useState<'slab' | 'plaster'>('slab');
  const [cementUnit, setCementUnit] = useState<'metric' | 'imperial'>('metric');
  // Concrete Slab Inputs
  const [slabLength, setSlabLength] = useState<number>(10);
  const [slabWidth, setSlabWidth] = useState<number>(10);
  const [slabThickness, setSlabThickness] = useState<number>(0.15); // meters (approx 6 inches)
  const [concreteRatio, setConcreteRatio] = useState<string>('1:1.5:3'); // M20 default
  // Plastering Inputs
  const [plasterArea, setPlasterArea] = useState<number>(50); // sq meters/sq ft
  const [plasterThickness, setPlasterThickness] = useState<number>(12); // mm
  const [plasterRatio, setPlasterRatio] = useState<string>('1:4'); // 1:4 cement:sand

  // --- 2. Brick Calculator State ---
  const [brickUnit, setBrickUnit] = useState<'metric' | 'imperial'>('metric');
  const [wallLength, setWallLength] = useState<number>(15); // m or ft
  const [wallHeight, setWallHeight] = useState<number>(3); // m or ft
  const [wallThickness, setWallThickness] = useState<number>(0.23); // m or inches (9 inch wall is 0.23m)
  const [brickLength, setBrickLength] = useState<number>(0.19); // modular brick size: 190mm
  const [brickWidth, setBrickWidth] = useState<number>(0.09); // 90mm
  const [brickHeight, setBrickHeight] = useState<number>(0.09); // 90mm
  const [brickMortarJoint, setBrickMortarJoint] = useState<number>(10); // mm
  const [brickWastage, setBrickWastage] = useState<number>(5); // %
  const [brickMortarRatio, setBrickMortarRatio] = useState<string>('1:6'); // 1:6 ratio

  // --- 3. Steel Weight Calculator State ---
  const [steelDiameter, setSteelDiameter] = useState<number>(12); // mm
  const [steelLength, setSteelLength] = useState<number>(12); // meters or feet
  const [steelLenUnit, setSteelLenUnit] = useState<'meters' | 'feet'>('meters');
  const [steelQty, setSteelQty] = useState<number>(10); // Quantity of bars

  // --- 4. Concrete Mix Ratio Calculator State ---
  const [mixGrade, setMixGrade] = useState<string>('M20');
  const [mixVolume, setMixVolume] = useState<number>(5); // m³ or cft
  const [mixUnit, setMixUnit] = useState<'m3' | 'cft'>('m3');

  // --- 5. Building Cost Calculator State ---
  const [buildingArea, setBuildingArea] = useState<number>(1500); // sq ft
  const [buildingQuality, setBuildingQuality] = useState<'budget' | 'standard' | 'premium' | 'luxury'>('standard');
  const [buildingCityTier, setBuildingCityTier] = useState<'tier1' | 'tier2' | 'tier3'>('tier2');

  // --- 6. Borewell Cost Calculator State ---
  const [borewellDepth, setBorewellDepth] = useState<number>(400); // feet
  const [borewellDiameter, setBorewellDiameter] = useState<string>('6.5'); // inches
  const [casingDepth, setCasingDepth] = useState<number>(80); // feet
  const [casingType, setCasingType] = useState<'pvc' | 'ms'>('pvc');
  const [pumpHP, setPumpHP] = useState<string>('2'); // HP
  const [groundType, setGroundType] = useState<'soft' | 'medium' | 'hard'>('medium');

  // --- 1. Cement Calculator Logic ---
  const calculateCement = () => {
    if (cementMode === 'slab') {
      let volume = 0;
      if (cementUnit === 'metric') {
        volume = slabLength * slabWidth * slabThickness;
      } else {
        // Imperial: converting cubic feet to cubic meters for calculation base
        const cft = slabLength * slabWidth * (slabThickness / 12); // thickness in inches
        volume = cft * 0.0283168;
      }

      // Mix proportions
      const parts = concreteRatio.split(':').map(Number);
      const cementPart = parts[0] || 1;
      const sandPart = parts[1] || 1.5;
      const aggregatePart = parts[2] || 3;
      const sumOfParts = cementPart + sandPart + aggregatePart;

      // Dry Volume factor is roughly 1.54 times the wet volume
      const dryVolume = volume * 1.54;

      const cementVol = (cementPart / sumOfParts) * dryVolume;
      const sandVol = (sandPart / sumOfParts) * dryVolume;
      const aggregateVol = (aggregatePart / sumOfParts) * dryVolume;

      // 1 Cement bag = 50 kg = 0.0347 cubic meters
      const cementBags = Math.ceil(cementVol / 0.0347);
      
      // Sand Weight: 1 cubic meter of dry sand is approx 1600 kg (1.6 metric tons)
      const sandTonnes = sandVol * 1.6;
      // Aggregate Weight: 1 cubic meter of dry aggregate is approx 1500 kg (1.5 metric tons)
      const aggregateTonnes = aggregateVol * 1.5;

      // Water required: approx 25-28 liters per bag of cement
      const waterLiters = cementBags * 25;

      return {
        wetVolume: volume,
        dryVolume,
        cementBags,
        cementKgs: cementBags * 50,
        sandVolM3: sandVol,
        sandVolCft: sandVol * 35.3147,
        sandTonnes,
        aggregateVolM3: aggregateVol,
        aggregateVolCft: aggregateVol * 35.3147,
        aggregateTonnes,
        waterLiters
      };
    } else {
      // Plastering mode
      let area = plasterArea;
      let thicknessM = plasterThickness / 1000; // mm to meters
      
      let volume = 0;
      if (cementUnit === 'metric') {
        volume = area * thicknessM;
      } else {
        // Area in sq ft, thickness in mm (convert thickness to ft: thickness / 25.4 / 12)
        const thicknessFt = (plasterThickness / 25.4) / 12;
        const volumeCft = area * thicknessFt;
        volume = volumeCft * 0.0283168; // to m3
      }

      const parts = plasterRatio.split(':').map(Number);
      const cementPart = parts[0] || 1;
      const sandPart = parts[1] || 4;
      const sumOfParts = cementPart + sandPart;

      // Plaster dry volume factor is approx 1.33
      const dryVolume = volume * 1.33;

      const cementVol = (cementPart / sumOfParts) * dryVolume;
      const sandVol = (sandPart / sumOfParts) * dryVolume;

      const cementBags = Math.ceil(cementVol / 0.0347);
      const sandTonnes = sandVol * 1.6;
      const waterLiters = cementBags * 22; // approx 22 liters per bag for mortar

      return {
        wetVolume: volume,
        dryVolume,
        cementBags,
        cementKgs: cementBags * 50,
        sandVolM3: sandVol,
        sandVolCft: sandVol * 35.3147,
        sandTonnes,
        waterLiters
      };
    }
  };

  // --- 2. Brick Calculator Logic ---
  const calculateBricks = () => {
    let wLength = wallLength;
    let wHeight = wallHeight;
    let wThick = wallThickness;

    // Convert to meters if input is imperial
    if (brickUnit === 'imperial') {
      wLength = wallLength * 0.3048; // ft to m
      wHeight = wallHeight * 0.3048; // ft to m
      wThick = wallThickness * 0.0254; // inches to m
    }

    const wallVolume = wLength * wHeight * wThick;

    // Joint thickness in meters
    const jointM = brickMortarJoint / 1000;

    // Dimensions of single brick with mortar
    const bLengthWithMortar = brickLength + jointM;
    const bWidthWithMortar = brickWidth + jointM;
    const bHeightWithMortar = brickHeight + jointM;

    const singleBrickVolWithMortar = bLengthWithMortar * bWidthWithMortar * bHeightWithMortar;
    const rawBrickCount = wallVolume / singleBrickVolWithMortar;
    
    // Applying wastage
    const totalBricks = Math.ceil(rawBrickCount * (1 + brickWastage / 100));

    // Volume of clean bricks without mortar
    const singleBrickVol = brickLength * brickWidth * brickHeight;
    const totalBrickVolNoMortar = totalBricks * singleBrickVol;

    // Mortar volume = Wall Volume - Bricks Volume
    let mortarVolumeWet = wallVolume - totalBrickVolNoMortar;
    if (mortarVolumeWet < 0) mortarVolumeWet = wallVolume * 0.30; // Fallback: mortar usually occupies ~30% volume

    // Dry Mortar volume has a shrinkage factor of ~1.33
    const mortarVolumeDry = mortarVolumeWet * 1.33;

    // Mortar materials ratio
    const parts = brickMortarRatio.split(':').map(Number);
    const cementPart = parts[0] || 1;
    const sandPart = parts[1] || 6;
    const sumOfParts = cementPart + sandPart;

    const cementVol = (cementPart / sumOfParts) * mortarVolumeDry;
    const sandVol = (sandPart / sumOfParts) * mortarVolumeDry;

    const cementBags = Math.ceil(cementVol / 0.0347);
    const sandTonnes = sandVol * 1.6;

    return {
      wallVolume,
      totalBricks,
      mortarVolumeWet,
      mortarVolumeDry,
      cementBags,
      sandVolCft: sandVol * 35.3147,
      sandTonnes
    };
  };

  // --- 3. Steel Weight Calculator Logic ---
  const calculateSteel = () => {
    // Unit weight in kg/meter = (D^2) / 162
    const unitWeightKgM = (steelDiameter * steelDiameter) / 162;
    
    let totalLenMeters = steelLength;
    if (steelLenUnit === 'feet') {
      totalLenMeters = steelLength * 0.3048; // feet to meters
    }

    const singleBarWeight = unitWeightKgM * totalLenMeters;
    const totalWeightKg = singleBarWeight * steelQty;
    const totalWeightTonnes = totalWeightKg / 1000;
    const totalWeightLbs = totalWeightKg * 2.20462;

    return {
      unitWeightKgM,
      unitWeightKgFt: unitWeightKgM * 0.3048,
      singleBarWeight,
      totalWeightKg,
      totalWeightTonnes,
      totalWeightLbs
    };
  };

  // --- 4. Concrete Mix Ratio Calculator Logic ---
  const calculateMixRatio = () => {
    let volM3 = mixVolume;
    if (mixUnit === 'cft') {
      volM3 = mixVolume * 0.0283168; // cft to m³
    }

    // Determine proportions based on Grade
    let ratioStr = '1:2:4'; // Fallback M15
    let spec = 'Normal RCC Slab & Pillars';
    let designStrength = '15 MPa (Megapascals) / 2175 PSI';
    
    switch (mixGrade) {
      case 'M5':
        ratioStr = '1:5:10';
        spec = 'Lean Concrete / Sub-foundation bed';
        designStrength = '5 MPa / 725 PSI';
        break;
      case 'M7.5':
        ratioStr = '1:4:8';
        spec = 'Plain Cement Concrete (PCC) leveling course';
        designStrength = '7.5 MPa / 1087 PSI';
        break;
      case 'M10':
        ratioStr = '1:3:6';
        spec = 'Foundation bedding, pathway bases';
        designStrength = '10 MPa / 1450 PSI';
        break;
      case 'M15':
        ratioStr = '1:2:4';
        spec = 'Residential floors, minor RCC works';
        designStrength = '15 MPa / 2175 PSI';
        break;
      case 'M20':
        ratioStr = '1:1.5:3';
        spec = 'Standard RCC slabs, beams, lintels, columns';
        designStrength = '20 MPa / 2900 PSI';
        break;
      case 'M25':
        ratioStr = '1:1:2';
        spec = 'Heavy-duty structural slabs, foundations, high-strength RCC';
        designStrength = '25 MPa / 3625 PSI';
        break;
    }

    const parts = ratioStr.split(':').map(Number);
    const cementPart = parts[0];
    const sandPart = parts[1];
    const aggPart = parts[2];
    const sum = cementPart + sandPart + aggPart;

    // Dry volume multiplier = 1.54
    const dryVol = volM3 * 1.54;

    const cementVol = (cementPart / sum) * dryVol;
    const sandVol = (sandPart / sum) * dryVol;
    const aggVol = (aggPart / sum) * dryVol;

    const cementBags = Math.ceil(cementVol / 0.0347);
    const cementKgs = cementBags * 50;
    const sandCft = sandVol * 35.3147;
    const aggCft = aggVol * 35.3147;

    // Approx water (approx 26-28 liters per bag of cement for workable concrete)
    const waterLiters = cementBags * 27;

    return {
      ratioStr,
      spec,
      designStrength,
      dryVol,
      cementBags,
      cementKgs,
      sandCft,
      sandM3: sandVol,
      aggCft,
      aggM3: aggVol,
      waterLiters
    };
  };

  // --- 5. Building Cost Calculator Logic ---
  const calculateBuildingCost = () => {
    // Preset base rates in currency
    let baseRate = 1800; // Standard INR per sq ft
    
    if (currency === 'INR') {
      switch (buildingQuality) {
        case 'budget': baseRate = 1400; break;
        case 'standard': baseRate = 1850; break;
        case 'premium': baseRate = 2400; break;
        case 'luxury': baseRate = 3800; break;
      }
    } else {
      // USD prices as base
      let baseRateUSD = 145;
      switch (buildingQuality) {
        case 'budget': baseRateUSD = 110; break;
        case 'standard': baseRateUSD = 145; break;
        case 'premium': baseRateUSD = 195; break;
        case 'luxury': baseRateUSD = 310; break;
      }
      // Convert from USD using our lookup rates
      const conversion = USD_CONVERSION_RATES[currency] || USD_CONVERSION_RATES.USD;
      baseRate = baseRateUSD * conversion.rate;
    }

    // City Tier multiplier
    let tierFactor = 1.0;
    switch (buildingCityTier) {
      case 'tier1': tierFactor = 1.15; break;
      case 'tier2': tierFactor = 1.00; break;
      case 'tier3': tierFactor = 0.90; break;
    }

    const calculatedRate = baseRate * tierFactor;
    const totalCost = buildingArea * calculatedRate;

    // Breakdown percentages
    const breakdown = [
      { name: 'Cement (16%)', percentage: 16, cost: totalCost * 0.16, color: 'bg-blue-600' },
      { name: 'Steel / Reinforcement (15%)', percentage: 15, cost: totalCost * 0.15, color: 'bg-zinc-600' },
      { name: 'Sand & Aggregates (12%)', percentage: 12, cost: totalCost * 0.12, color: 'bg-amber-600' },
      { name: 'Bricks, Blocks & Masonry (10%)', percentage: 10, cost: totalCost * 0.10, color: 'bg-red-600' },
      { name: 'Flooring, Tiles & Marble (8%)', percentage: 8, cost: totalCost * 0.08, color: 'bg-teal-600' },
      { name: 'Plumbing & Electrical fittings (10%)', percentage: 10, cost: totalCost * 0.10, color: 'bg-indigo-600' },
      { name: 'Doors, Windows & Woodwork (6%)', percentage: 6, cost: totalCost * 0.06, color: 'bg-orange-600' },
      { name: 'Painting & External finishing (5%)', percentage: 5, cost: totalCost * 0.05, color: 'bg-purple-600' },
      { name: 'Labor charges (18%)', percentage: 18, cost: totalCost * 0.18, color: 'bg-emerald-600' }
    ];

    return {
      calculatedRate,
      totalCost,
      breakdown
    };
  };

  // --- 6. Borewell Cost Calculator Logic ---
  const calculateBorewellCost = () => {
    const isINR = currency === 'INR';
    
    // Rates base
    let ratePerFootDrilling = isINR ? 110 : 1.50; // Increases with depth
    let rateCasingPerFoot = 0;
    let ratePumpCost = 0;

    // Dynamic drilling rate adjustment based on soil rock type
    let rockMultiplier = 1.0;
    switch (groundType) {
      case 'soft': rockMultiplier = 0.85; break;
      case 'medium': rockMultiplier = 1.0; break;
      case 'hard': rockMultiplier = 1.35; break;
    }

    // Casing Pipe rate depending on PVC/Mild Steel
    if (isINR) {
      rateCasingPerFoot = casingType === 'pvc' ? 290 : 540;
    } else {
      rateCasingPerFoot = casingType === 'pvc' ? 3.80 : 7.20;
    }

    // Pump costs depending on HP rating
    if (isINR) {
      switch (pumpHP) {
        case '1': ratePumpCost = 16000; break;
        case '2': ratePumpCost = 22000; break;
        case '3': ratePumpCost = 29000; break;
        case '5': ratePumpCost = 42000; break;
        default: ratePumpCost = 15000;
      }
    } else {
      switch (pumpHP) {
        case '1': ratePumpCost = 250; break;
        case '2': ratePumpCost = 350; break;
        case '3': ratePumpCost = 480; break;
        case '5': ratePumpCost = 680; break;
        default: ratePumpCost = 200;
      }
    }

    // Sliding depth pricing
    let drillingCost = 0;
    const remainingDepth = borewellDepth;

    if (isINR) {
      // First 100 ft: flat rate, next 100 higher, etc.
      if (remainingDepth <= 100) {
        drillingCost = remainingDepth * 90 * rockMultiplier;
      } else if (remainingDepth <= 300) {
        drillingCost = (100 * 90 + (remainingDepth - 100) * 115) * rockMultiplier;
      } else if (remainingDepth <= 600) {
        drillingCost = (100 * 90 + 200 * 115 + (remainingDepth - 300) * 140) * rockMultiplier;
      } else {
        drillingCost = (100 * 90 + 200 * 115 + 300 * 140 + (remainingDepth - 600) * 180) * rockMultiplier;
      }
    } else {
      // USD sliding
      if (remainingDepth <= 100) {
        drillingCost = remainingDepth * 1.20 * rockMultiplier;
      } else if (remainingDepth <= 300) {
        drillingCost = (100 * 1.20 + (remainingDepth - 100) * 1.55) * rockMultiplier;
      } else if (remainingDepth <= 600) {
        drillingCost = (100 * 1.20 + 200 * 1.55 + (remainingDepth - 300) * 1.90) * rockMultiplier;
      } else {
        drillingCost = (100 * 1.20 + 200 * 1.55 + 300 * 1.90 + (remainingDepth - 600) * 2.50) * rockMultiplier;
      }
    }

    let casingCost = casingDepth * rateCasingPerFoot;
    
    // Flat installation, flushing, accessories, transportation fees
    let transportFees = isINR ? 2500 : 40;
    let flushingFees = isINR ? 3000 : 50;
    let laborInstallation = isINR ? 4500 : 70;

    // Apply currency rate conversion to non-INR and non-USD values
    if (!isINR && currency !== 'USD') {
      const conversion = USD_CONVERSION_RATES[currency] || USD_CONVERSION_RATES.USD;
      drillingCost *= conversion.rate;
      casingCost *= conversion.rate;
      ratePumpCost *= conversion.rate;
      transportFees *= conversion.rate;
      flushingFees *= conversion.rate;
      laborInstallation *= conversion.rate;
    }

    const totalBorewellEstimate = drillingCost + casingCost + ratePumpCost + transportFees + flushingFees + laborInstallation;

    return {
      drillingCost,
      casingCost,
      ratePumpCost,
      transportFees,
      flushingFees,
      laborInstallation,
      totalBorewellEstimate
    };
  };

  // Run Calculations
  const cementResults = calculateCement();
  const brickResults = calculateBricks();
  const steelResults = calculateSteel();
  const mixResults = calculateMixRatio();
  const buildingResults = calculateBuildingCost();
  const borewellResults = calculateBorewellCost();

  const formatCurrency = (val: number) => {
    const config = USD_CONVERSION_RATES[currency] || USD_CONVERSION_RATES.USD;
    const locale = currency === 'INR' ? 'en-IN' : 'en-US';
    return `${config.symbol}${Math.round(val).toLocaleString(locale)}`;
  };

  // Filter tools based on search and category filters
  const processedTools = useMemo(() => {
    let result = [...TOOLS_DATA];
    if (selectedCategory) {
      result = result.filter((t) => t.category.toLowerCase() === selectedCategory.toLowerCase());
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.excerpt.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q)
      );
    }
    return result;
  }, [selectedCategory, searchQuery]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newParams = new URLSearchParams(searchParams);
    if (e.target.value) {
      newParams.set('search', e.target.value);
    } else {
      newParams.delete('search');
    }
    setSearchParams(newParams);
  };

  const handleCategorySelect = (category: string | null) => {
    const newParams = new URLSearchParams(searchParams);
    if (category) {
      newParams.set('category', category);
    } else {
      newParams.delete('category');
    }
    setSearchParams(newParams);
  };

  const renderTechnicalArticle = (toolId: ToolTab) => {
    switch (toolId) {
      case 'cement':
        return (
          <div className="space-y-6 font-sans">
            <div className="flex items-center gap-2 text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider font-mono">
              <BookOpen className="h-4 w-4" /> Technical Guide & Engineering Specifications
            </div>
            <h2 className="text-2xl font-extrabold text-zinc-900 dark:text-zinc-50 tracking-tight">
              Calculating Cement, Sand & Coarse Aggregates for Concrete Slabs and Plastering
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed animate-fade-in">
              When planning a concrete pour or brick wall plastering, accurately estimating materials prevents both costly project delays and material waste. In professional civil engineering, this is accomplished by calculating volumetric dry states and applying standard volumetric density ratios.
            </p>

            <div className="bg-zinc-100/50 dark:bg-zinc-900 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 space-y-2 animate-fade-in">
              <h4 className="text-xs font-mono uppercase tracking-wider font-bold text-zinc-800 dark:text-zinc-200">
                Key Principle: The 1.54 Dry Volume Multiplier
              </h4>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                When water is added to a dry mix of cement, sand, and aggregates, the particles settle into the void spaces between each other, resulting in a **decrease in volume by approximately 30% to 35%**. Therefore, to yield 1 cubic meter of wet concrete, we require roughly **1.54 cubic meters of dry ingredients**.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-bold text-zinc-800 dark:text-zinc-100 font-sans">Standard Nominals for Concrete Mixes</h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Concrete strength is classified under different grades designated by <strong>"M" (Mix)</strong> followed by the target compressive strength in Megapascals (MPa) after 28 days of curing:
              </p>
              <ul className="list-disc pl-5 text-xs text-zinc-500 dark:text-zinc-400 space-y-1.5">
                <li><strong>M20 (1 : 1.5 : 3)</strong>: Recommended standard for residential structural beams, slabs, lintels, and columns.</li>
                <li><strong>M15 (1 : 2 : 4)</strong>: Typically utilized for minor residential foundations, non-structural floor bedding, and pathways.</li>
                <li><strong>M10 (1 : 3 : 6)</strong>: General leveling concrete, plain cement bedding, and heavy base layers.</li>
              </ul>
            </div>

            <div className="space-y-3 border-t border-zinc-200 dark:border-zinc-800 pt-4">
              <h3 className="text-lg font-bold text-zinc-800 dark:text-zinc-100 font-sans">Plastering Mortar Metrics</h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Plastering calculations require a dry volume shrinkage factor of **1.33**. A standard cement-sand ratio of <strong>1:4</strong> is standard for ceiling and external plastering to ensure water resistance and strength, whereas a <strong>1:6</strong> ratio is common for internal masonry partitions.
              </p>
            </div>

            <div className="bg-blue-500/5 dark:bg-blue-500/10 p-4 rounded-xl border border-blue-500/10 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              <strong>💡 Pro Tip:</strong> Always add a **5% wastage buffer** to your cement bag calculations to account for site transport spillages, formwork leakage, and finishing tolerances!
            </div>
          </div>
        );

      case 'brick':
        return (
          <div className="space-y-6 font-sans">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider font-mono">
              <BookOpen className="h-4 w-4" /> Technical Guide & Engineering Specifications
            </div>
            <h2 className="text-2xl font-extrabold text-zinc-900 dark:text-zinc-50 tracking-tight animate-fade-in">
              Brick Masonry Estimation and Joint Mortar Mechanics
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
              Estimating brick masonry is a key step in structural planning. Accurate wall volume calculations help you order the correct quantities of bricks, cement bags, and fine sand.
            </p>

            <div className="bg-zinc-100/50 dark:bg-zinc-900 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 space-y-2">
              <h4 className="text-xs font-mono uppercase tracking-wider font-bold text-zinc-800 dark:text-zinc-200">
                Brick Sizing Standards
              </h4>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                A standard modular brick measures **190 mm × 90 mm × 90 mm**. When accounting for standard structural mortar joints of **10 mm**, the nominal dimension becomes **200 mm × 100 mm × 100 mm**. This makes calculating modular block layouts highly efficient.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-bold text-zinc-800 dark:text-zinc-100 font-sans">The Mortar Void Factor</h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Mortar typically occupies roughly **25% to 30%** of the total structural wall volume. To calculate materials:
              </p>
              <ul className="list-disc pl-5 text-xs text-zinc-500 dark:text-zinc-400 space-y-1.5">
                <li>Determine total wall volume (Length × Height × Thickness).</li>
                <li>Find the volume of a single raw brick.</li>
                <li>Subtract clean brick volume from wall volume to find wet mortar requirements.</li>
                <li>Multiply wet mortar volume by **1.33** to convert to dry bulk volume.</li>
              </ul>
            </div>

            <div className="bg-amber-500/5 dark:bg-amber-500/10 p-4 rounded-xl border border-amber-500/10 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed font-sans">
              <strong>⚠️ Wastage Alert:</strong> Brick transport, cutting for corners (half-bricks), and general construction handling results in an average **5% to 8% wastage**. Ensure to factor this in using the calculator input!
            </div>
          </div>
        );

      case 'steel':
        return (
          <div className="space-y-6 font-sans">
            <div className="flex items-center gap-2 text-xs font-bold text-zinc-600 dark:text-zinc-400 uppercase tracking-wider font-mono">
              <BookOpen className="h-4 w-4" /> Technical Guide & Engineering Specifications
            </div>
            <h2 className="text-2xl font-extrabold text-zinc-900 dark:text-zinc-50 tracking-tight animate-fade-in">
              TMT Reinforcement Steel: Weight Derivations and Bar Sizing
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
              Reinforcement steel bars (rebar) provide vital tensile strength to concrete elements. Rebar is sold by total weight (kg or tonnes), making it necessary to convert structural lengths into precise weight measurements.
            </p>

            <div className="bg-zinc-100/50 dark:bg-zinc-900 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 space-y-2">
              <h4 className="text-xs font-mono uppercase tracking-wider font-bold text-zinc-800 dark:text-zinc-200 font-sans">
                Mathematical Derivation: Why (D² / 162)?
              </h4>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed font-sans">
                The unit weight formula of a steel bar per meter length is derived from the volume of a cylinder multiplied by the density of structural steel:
                <br />
                <code className="font-mono bg-zinc-200 dark:bg-zinc-800 px-1 py-0.5 rounded text-[10px] text-blue-600 dark:text-blue-400">
                  Weight = Cross-sectional Area × Length × Density
                </code>
                <br />
                Since steel density is **7850 kg/m³**, calculating area for diameter <em className="font-mono">D</em> in mm leads to the universal constant: **Weight = D² / 162.28 kg per meter**.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-bold text-zinc-800 dark:text-zinc-100 font-sans">Standard Structural Bar Sizing Applications</h3>
              <ul className="list-disc pl-5 text-xs text-zinc-500 dark:text-zinc-400 space-y-1.5">
                <li><strong>8 mm to 10 mm</strong>: Primarily used for column stirrups, lateral ties, and temperature distribution meshes.</li>
                <li><strong>12 mm to 16 mm</strong>: Standard for residential concrete floor slabs, main beam rods, and normal structural lintels.</li>
                <li><strong>20 mm to 32 mm</strong>: Employed in heavy structural columns, main foundation rafts, and large scale commercial beams.</li>
              </ul>
            </div>
          </div>
        );

      case 'mix':
        return (
          <div className="space-y-6 font-sans">
            <div className="flex items-center gap-2 text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider font-mono">
              <BookOpen className="h-4 w-4" /> Technical Guide & Engineering Specifications
            </div>
            <h2 className="text-2xl font-extrabold text-zinc-900 dark:text-zinc-50 tracking-tight animate-fade-in">
              Nominal Concrete Mix Proportioning & Grade Strengths
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
              Nominal mixes are dry constituent proportions specified by general building regulations (like IS 456) for concrete works without requiring rigorous laboratory trial batches.
            </p>

            <div className="bg-zinc-100/50 dark:bg-zinc-900 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 space-y-2 font-sans">
              <h4 className="text-xs font-mono uppercase tracking-wider font-bold text-zinc-800 dark:text-zinc-200">
                Decoding Grade Designations (e.g., M20)
              </h4>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                In M20 concrete, <strong>"M"</strong> refers to the Mix, and <strong>"20"</strong> is the target compressive strength of a 150mm concrete cube after 28 days of curing, measured in Megapascals (MPa) or N/mm² (20 MPa is approximately **2900 PSI**).
              </p>
            </div>

            <div className="space-y-3 font-sans">
              <h3 className="text-lg font-bold text-zinc-800 dark:text-zinc-100 font-sans">Nominal Mix Proportions Chart</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-zinc-500 dark:text-zinc-400 border border-collapse border-zinc-200 dark:border-zinc-800">
                  <thead>
                    <tr className="bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300">
                      <th className="p-2 border border-zinc-200 dark:border-zinc-800">Grade</th>
                      <th className="p-2 border border-zinc-200 dark:border-zinc-800">Proportion (C : S : A)</th>
                      <th className="p-2 border border-zinc-200 dark:border-zinc-800">Typical Usage</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="p-2 border border-zinc-200 dark:border-zinc-800 font-bold">M25</td>
                      <td className="p-2 border border-zinc-200 dark:border-zinc-800 font-mono">1 : 1 : 2</td>
                      <td className="p-2 border border-zinc-200 dark:border-zinc-800">Heavy columns, foundations</td>
                    </tr>
                    <tr className="bg-zinc-50/50 dark:bg-zinc-900/30">
                      <td className="p-2 border border-zinc-200 dark:border-zinc-800 font-bold">M20</td>
                      <td className="p-2 border border-zinc-200 dark:border-zinc-800 font-mono">1 : 1.5 : 3</td>
                      <td className="p-2 border border-zinc-200 dark:border-zinc-800">Slabs, beams, structural pillars</td>
                    </tr>
                    <tr>
                      <td className="p-2 border border-zinc-200 dark:border-zinc-800 font-bold">M15</td>
                      <td className="p-2 border border-zinc-200 dark:border-zinc-800 font-mono">1 : 2 : 4</td>
                      <td className="p-2 border border-zinc-200 dark:border-zinc-800">Floors, pathways, minor works</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 'building':
        return (
          <div className="space-y-6 font-sans">
            <div className="flex items-center gap-2 text-xs font-bold text-purple-600 dark:text-purple-400 uppercase tracking-wider font-mono">
              <BookOpen className="h-4 w-4" /> Technical Guide & Engineering Specifications
            </div>
            <h2 className="text-2xl font-extrabold text-zinc-900 dark:text-zinc-50 tracking-tight animate-fade-in">
              Home Construction Cost Valuation and Budgeting Parameters
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
              Budgeting for residential construction relies on total built-up area and quality tiers. The plinth-area estimation method provides a fast, accurate forecast based on regional labor and material costs.
            </p>

            <div className="bg-zinc-100/50 dark:bg-zinc-900 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 space-y-2 font-sans font-medium">
              <h4 className="text-xs font-mono uppercase tracking-wider font-bold text-zinc-800 dark:text-zinc-200">
                Raw Materials Allocations (The 60-40 Rule)
              </h4>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                Generally, **60% of total construction costs** are consumed by raw materials, while **40% represents labor charges, contractor profits, and government permit/architect fees**. Cement and structural steel alone constitute approximately **31% of your overall project budget**!
              </p>
            </div>

            <div className="space-y-3 font-sans">
              <h3 className="text-lg font-bold text-zinc-800 dark:text-zinc-100">Quality Spec Tiers Explained</h3>
              <ul className="list-disc pl-5 text-xs text-zinc-500 dark:text-zinc-400 space-y-1.5">
                <li><strong>Budget</strong>: Standard red brick partitions, simple concrete floor finishes, basic plastic paint, and standard PVC plumbing.</li>
                <li><strong>Standard</strong>: Fly-ash masonry bricks, vitrified flooring tiles, modular kitchen layouts, and branded electrical wires.</li>
                <li><strong>Premium</strong>: High-strength RCC, double-charged flooring tiles, teak wood doors, and modern external texture paints.</li>
                <li><strong>Luxury</strong>: Custom design columns, Italian marble flooring, false ceiling, smart electrical panels, and premium CP fittings.</li>
              </ul>
            </div>
          </div>
        );

      case 'borewell':
        return (
          <div className="space-y-6 font-sans">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider font-mono">
              <BookOpen className="h-4 w-4" /> Technical Guide & Engineering Specifications
            </div>
            <h2 className="text-2xl font-extrabold text-zinc-900 dark:text-zinc-50 tracking-tight animate-fade-in">
              Borewell Drilling Cost Metrics, Casing Pipes & Soil Strata Profiles
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed font-sans">
              Drilling a borewell requires deep planning based on geographical water-tables. Drilling charges use a sliding rate scale, where costs per foot increase as the drilling depth deepens.
            </p>

            <div className="bg-zinc-100/50 dark:bg-zinc-900 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 space-y-2">
              <h4 className="text-xs font-mono uppercase tracking-wider font-bold text-zinc-800 dark:text-zinc-200">
                Understanding Casing Pipes
              </h4>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed font-sans">
                Casing pipes are installed inside the top soft-soil soil layers to **prevent soft mud or loose gravel from collapsing** into the deep rocky water-bearing cavity. MS steel casing is recommended for high load-bearing soils, while PVC casing is ideal for lighter, sand-free residential drilling.
              </p>
            </div>

            <div className="space-y-3 font-sans">
              <h3 className="text-lg font-bold text-zinc-800 dark:text-zinc-100">Pump Power Requirements</h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Selecting the right submersible water pump HP depends on total borewell depth to overcome head pressure and lift water efficiently:
              </p>
              <ul className="list-disc pl-5 text-xs text-zinc-500 dark:text-zinc-400 space-y-1.5">
                <li><strong>1 HP</strong>: Ideal for shallow bores up to 150 feet deep.</li>
                <li><strong>2 HP</strong>: Standard for residential depths up to 300 feet.</li>
                <li><strong>3 HP</strong>: Excellent head-pressure delivery up to 500 feet.</li>
                <li><strong>5 HP</strong>: Essential for rural agricultural or very deep industrial water-table bores.</li>
              </ul>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div
      id="tools-view-container"
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 transition-colors duration-200 bg-white dark:bg-zinc-950"
    >
      {selectedToolId === null ? (
        /* ==================== DIRECTORY / LIST VIEW ==================== */
        <div id="tools-directory-view" className="space-y-8 animate-fade-in">
          {/* Page Title & Breadcrumb */}
          <div className="border-b border-gray-200 dark:border-zinc-800 pb-6 mb-8">
            <div className="text-xs text-zinc-400 font-mono mb-2">
              <span>Home</span> / <span className="text-zinc-900 dark:text-zinc-100 font-semibold">Engineering Directory</span>
            </div>
            <h1 className="font-sans text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
              {selectedCategory ? `${selectedCategory} Tools` : 'All Engineering & Estimation Tools'}
            </h1>
            <p className="text-zinc-500 dark:text-zinc-400 mt-2 text-sm">
              Showing {processedTools.length} interactive calculators with comprehensive technical guide articles.
            </p>
          </div>

          {/* Filter and Search Bar Row */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 dark:border-zinc-900 pb-6 mb-8">
            
            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2 items-center">
              <button
                onClick={() => handleCategorySelect(null)}
                className={`text-xs px-3 py-1.5 rounded-full font-medium transition-colors cursor-pointer ${
                  selectedCategory === null
                    ? 'bg-blue-600 text-white'
                    : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800'
                }`}
              >
                All Tools
              </button>
              {['Materials', 'Masonry', 'Reinforcement', 'Recipes', 'Costing'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategorySelect(cat)}
                  className={`text-xs px-3 py-1.5 rounded-full font-medium transition-colors cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-blue-600 text-white'
                      : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <input
                type="text"
                placeholder="Search tools & specifications..."
                value={searchQuery}
                onChange={handleSearchChange}
                className="w-full rounded border border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 pl-3 pr-10 py-1.5 text-xs text-zinc-900 dark:text-zinc-100 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <Search className="absolute right-3 top-2 h-3.5 w-3.5 text-zinc-400" />
            </div>

          </div>

          {/* Main Two-Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Side: Cards */}
            <div className="lg:col-span-8 space-y-10">
              {processedTools.length === 0 ? (
                <div className="text-center py-20 border border-dashed border-gray-200 dark:border-zinc-800 rounded-xl animate-fade-in">
                  <p className="text-zinc-500 dark:text-zinc-400 text-sm">No engineering tools match your search criteria.</p>
                  <button
                    onClick={() => {
                      setSearchParams({});
                    }}
                    className="mt-4 text-xs text-blue-600 dark:text-blue-400 font-semibold hover:underline cursor-pointer"
                  >
                    Clear all filters
                  </button>
                </div>
              ) : (
                <div className="space-y-12">
                  {processedTools.map((tool) => (
                    <article
                      key={tool.id}
                      className="group flex flex-col md:flex-row gap-6 border-b border-gray-100 dark:border-zinc-900 pb-10 last:border-0 last:pb-0 animate-fade-in"
                    >
                      {/* Card Thumbnail */}
                      <div 
                        onClick={() => selectTool(tool.id)}
                        className="md:w-5/12 aspect-16/10 md:aspect-4/3 rounded-xl overflow-hidden bg-zinc-50 border border-gray-200 dark:border-zinc-900 flex-shrink-0 cursor-pointer shadow-sm group-hover:shadow-md transition-all"
                      >
                        <img
                          src={tool.image}
                          alt={tool.title}
                          className="h-full w-full object-cover group-hover:scale-102 transition-transform duration-500"
                        />
                      </div>

                      {/* Card Content */}
                      <div className="md:w-7/12 flex flex-col justify-between py-1 space-y-4">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/20 px-2 py-0.5 rounded">
                              {tool.category}
                            </span>
                            <span className="text-[10px] font-mono text-zinc-400 hidden sm:inline">
                              {tool.formula}
                            </span>
                          </div>
                          <button
                            onClick={() => selectTool(tool.id)}
                            className="font-sans text-xl font-bold text-zinc-900 dark:text-zinc-50 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-left leading-snug block cursor-pointer"
                          >
                            {tool.title}
                          </button>
                          <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed line-clamp-3 font-sans">
                            {tool.excerpt}
                          </p>
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {tool.specs.map(spec => (
                              <span key={spec} className="text-[10px] bg-zinc-100 dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400 px-2 py-0.5 rounded font-medium">
                                ✓ {spec}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-3">
                          {/* Author Line */}
                          <div className="flex items-center justify-between border-t border-gray-100 dark:border-zinc-900 pt-3">
                            <div className="flex items-center gap-2.5">
                              <img
                                src={tool.author.avatar}
                                alt={tool.author.name}
                                className="h-7 w-7 rounded-full object-cover border border-gray-100 dark:border-zinc-800"
                              />
                              <div className="flex flex-col text-[11px] leading-tight font-sans">
                                <span className="font-semibold text-zinc-800 dark:text-zinc-200">{tool.author.name}</span>
                                <span className="text-zinc-400">{tool.author.role}</span>
                              </div>
                            </div>
                            
                            {/* Meta statistics */}
                            <div className="flex items-center gap-x-3 text-[11px] text-zinc-400 dark:text-zinc-500 font-mono">
                              <span className="flex items-center gap-1">
                                <Clock className="h-3 w-3" /> {tool.readingTime} min
                              </span>
                              <span>·</span>
                              <span className="flex items-center gap-1">
                                <Eye className="h-3 w-3" /> {tool.viewCount}
                              </span>
                            </div>
                          </div>

                          {/* Launch Estimator Button */}
                          <button
                            onClick={() => selectTool(tool.id)}
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors cursor-pointer shadow-sm"
                          >
                            <span>Launch Calculator & Guide</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>

            {/* Right Side: Custom Engineering Sidebar (4 cols) */}
            <div className="lg:col-span-4 space-y-8">
              {/* Formula Card */}
              <div className="bg-zinc-50 dark:bg-zinc-900/40 p-6 rounded-2xl border border-gray-200 dark:border-zinc-850 space-y-4 shadow-sm">
                <h3 className="font-sans text-sm font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-100 flex items-center gap-2 border-b border-gray-150 dark:border-zinc-800 pb-3">
                  <Calculator className="h-4 w-4 text-blue-600 dark:text-blue-500" />
                  Popular Formulas
                </h3>
                <div className="space-y-3 text-xs">
                  <div className="p-2.5 bg-white dark:bg-zinc-950 rounded-lg border border-gray-100 dark:border-zinc-900">
                    <span className="font-semibold text-zinc-800 dark:text-zinc-300 block">Dry Volume Factor:</span>
                    <code className="text-blue-600 dark:text-blue-400 font-mono">Wet Concrete Volume × 1.54</code>
                  </div>
                  <div className="p-2.5 bg-white dark:bg-zinc-950 rounded-lg border border-gray-100 dark:border-zinc-900">
                    <span className="font-semibold text-zinc-800 dark:text-zinc-300 block">Unit Weight of Steel:</span>
                    <code className="text-blue-600 dark:text-blue-400 font-mono">(D² / 162) kg per meter</code>
                  </div>
                  <div className="p-2.5 bg-white dark:bg-zinc-950 rounded-lg border border-gray-100 dark:border-zinc-900">
                    <span className="font-semibold text-zinc-800 dark:text-zinc-300 block">Plaster Shrinkage Factor:</span>
                    <code className="text-blue-600 dark:text-blue-400 font-mono">Wet Mortar Volume × 1.33</code>
                  </div>
                </div>
              </div>

              {/* Best Practices Card */}
              <div className="bg-zinc-50 dark:bg-zinc-900/40 p-6 rounded-2xl border border-gray-200 dark:border-zinc-850 space-y-4 shadow-sm">
                <h3 className="font-sans text-sm font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-100 flex items-center gap-2 border-b border-gray-150 dark:border-zinc-800 pb-3">
                  <Award className="h-4 w-4 text-emerald-600 dark:text-emerald-500" />
                  Pro Estimator Tips
                </h3>
                <ul className="space-y-3 text-xs text-zinc-600 dark:text-zinc-400">
                  <li className="flex gap-2">
                    <span className="text-emerald-600 dark:text-emerald-500 font-bold">✓</span>
                    <span><strong>Wastage Allowances:</strong> Add 5-10% to bricks and cement bags to account for material handling breakage.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-emerald-600 dark:text-emerald-500 font-bold">✓</span>
                    <span><strong>Granite Strata:</strong> In drilling borewells, granite rock strata increases drilling costs by roughly 35%.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-emerald-600 dark:text-emerald-500 font-bold">✓</span>
                    <span><strong>Concrete Curing:</strong> Ensure concrete slabs remain submerged/wet for 10-14 days for optimal strength.</span>
                  </li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      ) : (
        /* ==================== SELECTED TOOL DETAIL VIEW ==================== */
        <div id="selected-tool-detail-view" className="space-y-8 animate-fade-in">
          {/* Breadcrumb & Navigation */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 dark:border-zinc-850 pb-6">
            <div className="space-y-1">
              <div className="text-xs text-zinc-400 font-mono">
                <button onClick={() => selectTool(null)} className="hover:underline cursor-pointer">Tools Directory</button> / <span className="text-zinc-900 dark:text-zinc-100 font-semibold">{TOOLS_DATA.find((t) => t.id === selectedToolId)?.title}</span>
              </div>
              <button 
                onClick={() => selectTool(null)}
                className="inline-flex items-center gap-1.5 text-xs text-blue-600 dark:text-blue-400 hover:underline font-bold font-sans cursor-pointer pt-1"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Back to Tools Directory</span>
              </button>
            </div>
          </div>

          {/* Stacked Layout: Top Content & Bottom Tool Design */}
          <div className="space-y-10 max-w-4xl mx-auto">
            {/* Top Section: Comprehensive Technical Article Guide */}
            <div className="bg-white dark:bg-zinc-950 p-6 sm:p-8 md:p-10 rounded-2xl border border-gray-200 dark:border-zinc-900 shadow-sm space-y-8 animate-fade-in">
              {/* Article Content */}
              {renderTechnicalArticle(selectedToolId)}

              {/* Author & Profile Card */}
              {(() => {
                const toolMeta = TOOLS_DATA.find((t) => t.id === selectedToolId);
                if (!toolMeta) return null;
                return (
                  <div className="border-t border-gray-150 dark:border-zinc-900 pt-6 mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in">
                    <div className="flex items-center gap-3">
                      <img
                        src={toolMeta.author.avatar}
                        alt={toolMeta.author.name}
                        className="h-10 w-10 rounded-full object-cover border border-gray-100 dark:border-zinc-800"
                      />
                      <div className="flex flex-col font-sans">
                        <span className="text-xs text-zinc-400">Authored & Verified by:</span>
                        <span className="text-sm font-bold text-zinc-800 dark:text-zinc-100">{toolMeta.author.name}</span>
                        <span className="text-[11px] text-zinc-400">{toolMeta.author.role}</span>
                      </div>
                    </div>
                    <div className="text-right font-mono text-[11px] text-zinc-400 space-y-0.5">
                      <div>Published: {toolMeta.publishDate}</div>
                      <div>Estimated Read Time: {toolMeta.readingTime} mins</div>
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Bottom Section: Dynamic Interactive Calculator Card */}
            <div className="border border-gray-200 dark:border-zinc-800 rounded-2xl p-6 sm:p-8 bg-zinc-50/40 dark:bg-zinc-900/20 shadow-lg backdrop-blur-sm animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 dark:border-zinc-800 pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <Calculator className="h-5 w-5 text-blue-600 dark:text-blue-500" />
                  <h3 className="font-sans text-lg font-bold text-zinc-900 dark:text-zinc-100">
                    Interactive Calculator Workspace
                  </h3>
                </div>

                {/* Pricing Unit Currency Toggle with Multi-Country Support */}
                <div className="flex items-center gap-2.5 bg-white dark:bg-zinc-900 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-zinc-850 shadow-sm self-start sm:self-auto">
                  <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 flex items-center gap-1">
                    <Coins className="h-4 w-4 text-blue-600 dark:text-blue-500" />
                    Currency:
                  </span>
                  <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value as any)}
                    className="rounded-md border border-gray-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-xs font-semibold text-zinc-850 dark:text-zinc-100 px-2 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer shadow-sm"
                  >
                    {Object.entries(USD_CONVERSION_RATES).map(([code, config]) => (
                      <option key={code} value={code}>
                        {config.label} ({config.symbol})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
                
                {/* 1. CEMENT CALCULATOR PANEL */}
            {activeTab === 'cement' && (
              <div id="cement-calc-panel" className="space-y-6 animate-fade-in">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 dark:border-zinc-800 pb-4">
                  <div>
                    <h3 className="font-sans text-xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 flex items-center gap-2">
                      <Layers className="h-5 w-5 text-blue-600 dark:text-blue-500" />
                      Cement, Sand & Aggregate Calculator
                    </h3>
                    <p className="text-xs text-zinc-400 mt-1 font-sans">
                      Estimates standard quantities for RCC slab structures or wall plastering.
                    </p>
                  </div>
                  
                  {/* Mode Selector */}
                  <div className="flex rounded-lg overflow-hidden border border-gray-200 dark:border-zinc-800 self-start">
                    <button
                      id="cement-mode-slab"
                      onClick={() => setCementMode('slab')}
                      className={`px-3 py-1.5 text-xs font-sans cursor-pointer font-medium transition-colors ${
                        cementMode === 'slab' ? 'bg-blue-600 text-white' : 'bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100'
                      }`}
                    >
                      Concrete Slab
                    </button>
                    <button
                      id="cement-mode-plaster"
                      onClick={() => setCementMode('plaster')}
                      className={`px-3 py-1.5 text-xs font-sans cursor-pointer font-medium transition-colors ${
                        cementMode === 'plaster' ? 'bg-blue-600 text-white' : 'bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100'
                      }`}
                    >
                      Plastering
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  {/* Inputs Column */}
                  <div className="md:col-span-5 space-y-4">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400">Parameter Specifications</h4>
                    
                    {/* Unit System */}
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-mono text-zinc-400">Measurement Unit System</label>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          id="cement-unit-metric"
                          onClick={() => setCementUnit('metric')}
                          className={`py-1.5 text-xs font-semibold rounded border cursor-pointer ${
                            cementUnit === 'metric' ? 'bg-blue-500/10 border-blue-500 text-blue-600' : 'border-gray-200 dark:border-zinc-850 bg-white dark:bg-zinc-900 text-zinc-600'
                          }`}
                        >
                          Metric (m / mm)
                        </button>
                        <button
                          id="cement-unit-imperial"
                          onClick={() => setCementUnit('imperial')}
                          className={`py-1.5 text-xs font-semibold rounded border cursor-pointer ${
                            cementUnit === 'imperial' ? 'bg-blue-500/10 border-blue-500 text-blue-600' : 'border-gray-200 dark:border-zinc-850 bg-white dark:bg-zinc-900 text-zinc-600'
                          }`}
                        >
                          Imperial (ft / inches)
                        </button>
                      </div>
                    </div>

                    {cementMode === 'slab' ? (
                      <>
                        {/* Slab Dimensions */}
                        <div className="space-y-2">
                          <label className="text-xs font-sans font-semibold text-zinc-700 dark:text-zinc-300 block">Slab Length ({cementUnit === 'metric' ? 'm' : 'ft'})</label>
                          <input
                            id="slab-length-input"
                            type="number"
                            min="1"
                            value={slabLength}
                            onChange={(e) => setSlabLength(Math.max(1, Number(e.target.value)))}
                            className="w-full rounded-lg border border-gray-300 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100"
                          />
                        </div>

                        <div className="space-y-2">
                          <label className="text-xs font-sans font-semibold text-zinc-700 dark:text-zinc-300 block">Slab Width ({cementUnit === 'metric' ? 'm' : 'ft'})</label>
                          <input
                            id="slab-width-input"
                            type="number"
                            min="1"
                            value={slabWidth}
                            onChange={(e) => setSlabWidth(Math.max(1, Number(e.target.value)))}
                            className="w-full rounded-lg border border-gray-300 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100"
                          />
                        </div>

                        <div className="space-y-2">
                          <label className="text-xs font-sans font-semibold text-zinc-700 dark:text-zinc-300 block">
                            Thickness ({cementUnit === 'metric' ? 'meters' : 'inches'})
                          </label>
                          <input
                            id="slab-thickness-input"
                            type="number"
                            step="0.01"
                            min="0.01"
                            value={slabThickness}
                            onChange={(e) => setSlabThickness(Math.max(0.01, Number(e.target.value)))}
                            className="w-full rounded-lg border border-gray-300 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100"
                          />
                        </div>

                        <div className="space-y-2">
                          <label className="text-xs font-sans font-semibold text-zinc-700 dark:text-zinc-300 block">Concrete Nominal Grade Ratio</label>
                          <select
                            id="concrete-ratio-select"
                            value={concreteRatio}
                            onChange={(e) => setConcreteRatio(e.target.value)}
                            className="w-full rounded-lg border border-gray-300 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none"
                          >
                            <option value="1:1.5:3">M20 (1 : 1.5 : 3) - Standard Slabs</option>
                            <option value="1:1:2">M25 (1 : 1 : 2) - Heavy Reinforced</option>
                            <option value="1:2:4">M15 (1 : 2 : 4) - Normal Foundations</option>
                            <option value="1:3:6">M10 (1 : 3 : 6) - Plain Concrete</option>
                          </select>
                        </div>
                      </>
                    ) : (
                      <>
                        {/* Plastering dimensions */}
                        <div className="space-y-2">
                          <label className="text-xs font-sans font-semibold text-zinc-700 dark:text-zinc-300 block">
                            Plaster Area ({cementUnit === 'metric' ? 'sq meters' : 'sq feet'})
                          </label>
                          <input
                            id="plaster-area-input"
                            type="number"
                            min="1"
                            value={plasterArea}
                            onChange={(e) => setPlasterArea(Math.max(1, Number(e.target.value)))}
                            className="w-full rounded-lg border border-gray-300 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100"
                          />
                        </div>

                        <div className="space-y-2">
                          <label className="text-xs font-sans font-semibold text-zinc-700 dark:text-zinc-300 block">Thickness (mm)</label>
                          <select
                            id="plaster-thickness-select"
                            value={plasterThickness}
                            onChange={(e) => setPlasterThickness(Number(e.target.value))}
                            className="w-full rounded-lg border border-gray-300 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100"
                          >
                            <option value={12}>12 mm - Interior Ceiling/Slick walls</option>
                            <option value={15}>15 mm - Interior Standard walls</option>
                            <option value={20}>20 mm - Exterior rough walls</option>
                          </select>
                        </div>

                        <div className="space-y-2">
                          <label className="text-xs font-sans font-semibold text-zinc-700 dark:text-zinc-300 block">Mortar Mix Ratio (Cement : Sand)</label>
                          <select
                            id="plaster-ratio-select"
                            value={plasterRatio}
                            onChange={(e) => setPlasterRatio(e.target.value)}
                            className="w-full rounded-lg border border-gray-300 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none"
                          >
                            <option value="1:3">1:3 (Rich Mortar - High Strength)</option>
                            <option value="1:4">1:4 (Recommended for Ceiling/Interior)</option>
                            <option value="1:5">1:5 (Standard plastering walls)</option>
                            <option value="1:6">1:6 (Normal brick joint mortar)</option>
                          </select>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Calculations Result Column */}
                  <div className="md:col-span-7 bg-white dark:bg-zinc-900 p-6 rounded-xl border border-gray-150 dark:border-zinc-850 space-y-6">
                    <div className="flex items-center justify-between border-b border-gray-100 dark:border-zinc-800 pb-3">
                      <h4 className="text-sm font-sans font-bold text-zinc-800 dark:text-zinc-200">Material Estimations</h4>
                      <span className="text-[11px] font-mono text-blue-600 dark:text-blue-400 font-bold bg-blue-50 dark:bg-blue-950/40 px-2 py-0.5 rounded">
                        Calculated Dry volume factor
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-zinc-50 dark:bg-zinc-950 p-4 rounded-lg border border-gray-100 dark:border-zinc-850 flex flex-col justify-center">
                        <span className="text-[11px] font-mono text-zinc-400 uppercase">Wet Concrete Vol</span>
                        <span className="text-lg font-extrabold text-zinc-900 dark:text-zinc-100">
                          {cementResults.wetVolume.toFixed(3)} m³ 
                          <span className="text-xs text-zinc-400 font-normal block">
                            ({(cementResults.wetVolume * 35.3147).toFixed(1)} Cubic Feet)
                          </span>
                        </span>
                      </div>

                      <div className="bg-zinc-50 dark:bg-zinc-950 p-4 rounded-lg border border-gray-100 dark:border-zinc-850 flex flex-col justify-center">
                        <span className="text-[11px] font-mono text-zinc-400 uppercase">Dry Mix Volume (+Shrinkage)</span>
                        <span className="text-lg font-extrabold text-zinc-900 dark:text-zinc-100">
                          {cementResults.dryVolume.toFixed(3)} m³
                          <span className="text-xs text-zinc-400 font-normal block">
                            ({(cementResults.dryVolume * 35.3147).toFixed(1)} Cubic Feet)
                          </span>
                        </span>
                      </div>
                    </div>

                    {/* Results table */}
                    <div className="space-y-3.5 pt-2">
                      <div className="flex items-center justify-between text-sm border-b border-gray-100 dark:border-zinc-850 pb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                          <span className="font-medium text-zinc-700 dark:text-zinc-300">Cement bags required</span>
                        </div>
                        <span className="font-mono font-bold text-blue-600 dark:text-blue-400 text-base">
                          {cementResults.cementBags} Bags <span className="text-xs font-normal text-zinc-400">({cementResults.cementKgs} kg)</span>
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-sm border-b border-gray-100 dark:border-zinc-850 pb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                          <span className="font-medium text-zinc-700 dark:text-zinc-300">Sand Quantity</span>
                        </div>
                        <span className="font-mono font-bold text-zinc-800 dark:text-zinc-200">
                          {cementResults.sandTonnes.toFixed(2)} Metric Tons <span className="text-xs font-normal text-zinc-400">({cementResults.sandVolCft.toFixed(1)} cft)</span>
                        </span>
                      </div>

                      {cementMode === 'slab' && (
                        <div className="flex items-center justify-between text-sm border-b border-gray-100 dark:border-zinc-850 pb-2">
                          <div className="flex items-center gap-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-zinc-500" />
                            <span className="font-medium text-zinc-700 dark:text-zinc-300">Coarse Aggregates (Stone gravel)</span>
                          </div>
                          <span className="font-mono font-bold text-zinc-800 dark:text-zinc-200">
                            {('aggregateTonnes' in cementResults) ? cementResults.aggregateTonnes.toFixed(2) : 0} Tons 
                            <span className="text-xs font-normal text-zinc-400"> ({('aggregateVolCft' in cementResults) ? cementResults.aggregateVolCft.toFixed(1) : 0} cft)</span>
                          </span>
                        </div>
                      )}

                      <div className="flex items-center justify-between text-sm border-b border-gray-100 dark:border-zinc-850 pb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                          <span className="font-medium text-zinc-700 dark:text-zinc-300">Approx Water Volume</span>
                        </div>
                        <span className="font-mono font-bold text-cyan-600 dark:text-cyan-400">
                          ~ {cementResults.waterLiters} Liters
                        </span>
                      </div>
                    </div>

                    <div className="bg-amber-50 dark:bg-yellow-950/20 rounded-xl p-4 border border-amber-100 dark:border-yellow-950 flex gap-3 text-amber-800 dark:text-yellow-400">
                      <Info className="h-5 w-5 shrink-0 mt-0.5" />
                      <div className="text-xs leading-relaxed font-sans">
                        <strong>Estimation Guidance:</strong> Wet cement reduces volume when water is added as sand grains nestle into concrete voids. Hence we use the <strong>1.54 multiplier</strong> for dry concrete slab mix, and <strong>1.33</strong> for wet mortar to ensure you do not run short.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 2. BRICK CALCULATOR PANEL */}
            {activeTab === 'brick' && (
              <div id="brick-calc-panel" className="space-y-6 animate-fade-in">
                <div className="border-b border-gray-200 dark:border-zinc-800 pb-4">
                  <h3 className="font-sans text-xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 flex items-center gap-2">
                    <Hammer className="h-5 w-5 text-red-600 dark:text-red-500" />
                    Wall Bricks & Masonry Mortar Calculator
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1 font-sans">
                    Estimates brick count, cement, and sand ratios required to lay a brick wall.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  {/* Inputs Column */}
                  <div className="md:col-span-5 space-y-4">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400">Wall & Brick Dimensions</h4>
                    
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-mono text-zinc-400">Dimension Metric</label>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          id="brick-unit-metric"
                          onClick={() => setBrickUnit('metric')}
                          className={`py-1.5 text-xs font-semibold rounded border cursor-pointer ${
                            brickUnit === 'metric' ? 'bg-red-500/10 border-red-500 text-red-600' : 'border-gray-200 dark:border-zinc-850 bg-white dark:bg-zinc-900 text-zinc-600'
                          }`}
                        >
                          Metric (meters)
                        </button>
                        <button
                          id="brick-unit-imperial"
                          onClick={() => setBrickUnit('imperial')}
                          className={`py-1.5 text-xs font-semibold rounded border cursor-pointer ${
                            brickUnit === 'imperial' ? 'bg-red-500/10 border-red-500 text-red-600' : 'border-gray-200 dark:border-zinc-850 bg-white dark:bg-zinc-900 text-zinc-600'
                          }`}
                        >
                          Imperial (ft / inches)
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-xs font-sans font-semibold text-zinc-700 dark:text-zinc-300 block">Wall Length ({brickUnit === 'metric' ? 'm' : 'ft'})</label>
                        <input
                          id="wall-length-input"
                          type="number"
                          value={wallLength}
                          onChange={(e) => setWallLength(Math.max(1, Number(e.target.value)))}
                          className="w-full rounded-lg border border-gray-300 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-sm text-zinc-900 dark:text-zinc-100"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-sans font-semibold text-zinc-700 dark:text-zinc-300 block">Wall Height ({brickUnit === 'metric' ? 'm' : 'ft'})</label>
                        <input
                          id="wall-height-input"
                          type="number"
                          value={wallHeight}
                          onChange={(e) => setWallHeight(Math.max(1, Number(e.target.value)))}
                          className="w-full rounded-lg border border-gray-300 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-sm text-zinc-900 dark:text-zinc-100"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-sans font-semibold text-zinc-700 dark:text-zinc-300 block">
                        Wall Thickness ({brickUnit === 'metric' ? 'meters' : 'inches'})
                      </label>
                      <input
                        id="wall-thickness-input"
                        type="number"
                        step="0.01"
                        value={wallThickness}
                        onChange={(e) => setWallThickness(Math.max(0.01, Number(e.target.value)))}
                        className="w-full rounded-lg border border-gray-300 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100"
                      />
                      <span className="text-[10px] text-zinc-400 font-mono block">Tip: 9 inches = 0.23m. 4.5 inches = 0.11m.</span>
                    </div>

                    <div className="border-t border-gray-150 dark:border-zinc-850 pt-3 space-y-3">
                      <label className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block">Single Brick Size Preset (Metric)</label>
                      <div className="grid grid-cols-3 gap-2">
                        <button
                          id="brick-size-std"
                          onClick={() => {
                            setBrickLength(0.19);
                            setBrickWidth(0.09);
                            setBrickHeight(0.09);
                          }}
                          className={`py-1 text-xs rounded border cursor-pointer ${
                            brickLength === 0.19 ? 'bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 border-zinc-400' : 'border-gray-200 dark:border-zinc-900 text-zinc-500'
                          }`}
                        >
                          Modular (19x9x9cm)
                        </button>
                        <button
                          id="brick-size-traditional"
                          onClick={() => {
                            setBrickLength(0.23);
                            setBrickWidth(0.11);
                            setBrickHeight(0.07);
                          }}
                          className={`py-1 text-xs rounded border cursor-pointer ${
                            brickLength === 0.23 ? 'bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 border-zinc-400' : 'border-gray-200 dark:border-zinc-900 text-zinc-500'
                          }`}
                        >
                          Traditional (23x11x7cm)
                        </button>
                        <button
                          id="brick-size-flyash"
                          onClick={() => {
                            setBrickLength(0.23);
                            setBrickWidth(0.11);
                            setBrickHeight(0.08);
                          }}
                          className={`py-1 text-xs rounded border cursor-pointer ${
                            brickLength === 0.23 && brickHeight === 0.08 ? 'bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 border-zinc-400' : 'border-gray-200 dark:border-zinc-900 text-zinc-500'
                          }`}
                        >
                          Fly Ash (23x11x8cm)
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-xs font-sans font-semibold text-zinc-700 dark:text-zinc-300 block">Wastage %</label>
                        <input
                          id="brick-wastage-input"
                          type="number"
                          value={brickWastage}
                          onChange={(e) => setBrickWastage(Math.max(0, Number(e.target.value)))}
                          className="w-full rounded-lg border border-gray-300 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-sm text-zinc-900 dark:text-zinc-100"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-sans font-semibold text-zinc-700 dark:text-zinc-300 block">Mortar Ratio</label>
                        <select
                          id="brick-mortar-ratio"
                          value={brickMortarRatio}
                          onChange={(e) => setBrickMortarRatio(e.target.value)}
                          className="w-full rounded-lg border border-gray-300 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none"
                        >
                          <option value="1:4">1:4 Ratio</option>
                          <option value="1:5">1:5 Ratio</option>
                          <option value="1:6">1:6 Ratio</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Calculations Result Column */}
                  <div className="md:col-span-7 bg-white dark:bg-zinc-900 p-6 rounded-xl border border-gray-150 dark:border-zinc-850 space-y-6">
                    <div className="flex items-center justify-between border-b border-gray-100 dark:border-zinc-800 pb-3">
                      <h4 className="text-sm font-sans font-bold text-zinc-800 dark:text-zinc-200">Brick & Mortar Results</h4>
                      <span className="text-[11px] font-mono text-red-600 dark:text-red-400 font-bold bg-red-50 dark:bg-red-950/40 px-2 py-0.5 rounded">
                        Joint allowance: {brickMortarJoint}mm
                      </span>
                    </div>

                    <div className="bg-red-500/5 dark:bg-red-500/10 p-5 rounded-xl border border-red-500/20 text-center space-y-1">
                      <span className="text-xs text-red-600 dark:text-red-400 font-mono uppercase tracking-wider font-bold">Total Bricks Required</span>
                      <div className="text-4xl font-extrabold text-zinc-900 dark:text-zinc-50 tracking-tight font-mono">
                        {brickResults.totalBricks.toLocaleString()}
                      </div>
                      <p className="text-[11px] text-zinc-400 font-sans">
                        Includes {brickWastage}% wastage allowance for breakage/fitting.
                      </p>
                    </div>

                    <div className="space-y-3.5 pt-2">
                      <div className="flex items-center justify-between text-sm border-b border-gray-100 dark:border-zinc-850 pb-2">
                        <span className="font-medium text-zinc-700 dark:text-zinc-300">Total Wall Volume</span>
                        <span className="font-mono font-bold text-zinc-900 dark:text-zinc-100">
                          {brickResults.wallVolume.toFixed(3)} m³
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-sm border-b border-gray-100 dark:border-zinc-850 pb-2">
                        <span className="font-medium text-zinc-700 dark:text-zinc-300">Mortar Volume (Dry Mix)</span>
                        <span className="font-mono font-bold text-zinc-900 dark:text-zinc-100">
                          {brickResults.mortarVolumeDry.toFixed(3)} m³
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-sm border-b border-gray-100 dark:border-zinc-850 pb-2">
                        <span className="font-medium text-zinc-700 dark:text-zinc-300">Cement Required for mortar</span>
                        <span className="font-mono font-bold text-red-600 dark:text-red-400">
                          {brickResults.cementBags} Bags <span className="text-xs font-normal text-zinc-400">({brickResults.cementBags * 50} kg)</span>
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-sm border-b border-gray-100 dark:border-zinc-850 pb-2">
                        <span className="font-medium text-zinc-700 dark:text-zinc-300">Sand Required for mortar</span>
                        <span className="font-mono font-bold text-zinc-900 dark:text-zinc-100">
                          {brickResults.sandTonnes.toFixed(2)} Tons <span className="text-xs font-normal text-zinc-400">({brickResults.sandVolCft.toFixed(1)} cft)</span>
                        </span>
                      </div>
                    </div>

                    <div className="text-xs text-zinc-400 font-sans border-t border-gray-100 dark:border-zinc-800 pt-3 leading-relaxed">
                      💡 Standard brick joint size is assumed to be <strong>10mm</strong>. Changing brick preset automatically converts metrics.
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 3. STEEL WEIGHT CALCULATOR PANEL */}
            {activeTab === 'steel' && (
              <div id="steel-calc-panel" className="space-y-6 animate-fade-in">
                <div className="border-b border-gray-200 dark:border-zinc-800 pb-4">
                  <h3 className="font-sans text-xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 flex items-center gap-2">
                    <Construction className="h-5 w-5 text-zinc-600 dark:text-zinc-500" />
                    TMT Reinforcement Steel Weight Calculator
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1 font-sans">
                    Calculates steel weights of structural reinforcement bars using the engineering formula d²/162.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  {/* Inputs Column */}
                  <div className="md:col-span-5 space-y-4">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400">Bar Specifications</h4>
                    
                    <div className="space-y-2">
                      <label className="text-xs font-sans font-semibold text-zinc-700 dark:text-zinc-300 block">Bar Diameter (mm)</label>
                      <select
                        id="steel-diameter-select"
                        value={steelDiameter}
                        onChange={(e) => setSteelDiameter(Number(e.target.value))}
                        className="w-full rounded-lg border border-gray-300 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none"
                      >
                        <option value={8}>8 mm (Slabs & Stirrups)</option>
                        <option value={10}>10 mm (Slabs & Distribution bars)</option>
                        <option value={12}>12 mm (Main reinforcement slabs/beams)</option>
                        <option value={16}>16 mm (Beams & Columns)</option>
                        <option value={20}>20 mm (Heavy beams, multi-story columns)</option>
                        <option value={25}>25 mm (Special foundation work)</option>
                        <option value={32}>32 mm (Industrial structural load)</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-sans font-semibold text-zinc-700 dark:text-zinc-300 block">Length Unit</label>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          id="steel-unit-meters"
                          onClick={() => setSteelLenUnit('meters')}
                          className={`py-1.5 text-xs font-semibold rounded border cursor-pointer ${
                            steelLenUnit === 'meters' ? 'bg-zinc-800 text-white dark:bg-zinc-100 dark:text-zinc-900 border-zinc-800' : 'border-gray-200 dark:border-zinc-850 bg-white dark:bg-zinc-900 text-zinc-600'
                          }`}
                        >
                          Meters
                        </button>
                        <button
                          id="steel-unit-feet"
                          onClick={() => setSteelLenUnit('feet')}
                          className={`py-1.5 text-xs font-semibold rounded border cursor-pointer ${
                            steelLenUnit === 'feet' ? 'bg-zinc-800 text-white dark:bg-zinc-100 dark:text-zinc-900 border-zinc-800' : 'border-gray-200 dark:border-zinc-850 bg-white dark:bg-zinc-900 text-zinc-600'
                          }`}
                        >
                          Feet
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-sans font-semibold text-zinc-700 dark:text-zinc-300 block">Length of single bar ({steelLenUnit})</label>
                      <input
                        id="steel-length-input"
                        type="number"
                        min="1"
                        value={steelLength}
                        onChange={(e) => setSteelLength(Math.max(1, Number(e.target.value)))}
                        className="w-full rounded-lg border border-gray-300 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100"
                      />
                      <span className="text-[10px] text-zinc-400 block font-mono">Standard full length of a commercial TMT bar is approx 12 meters (40 feet).</span>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-sans font-semibold text-zinc-700 dark:text-zinc-300 block">Quantity (No. of bars)</label>
                      <input
                        id="steel-qty-input"
                        type="number"
                        min="1"
                        value={steelQty}
                        onChange={(e) => setSteelQty(Math.max(1, Number(e.target.value)))}
                        className="w-full rounded-lg border border-gray-300 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100"
                      />
                    </div>
                  </div>

                  {/* Calculations Result Column */}
                  <div className="md:col-span-7 bg-white dark:bg-zinc-900 p-6 rounded-xl border border-gray-150 dark:border-zinc-850 space-y-6">
                    <div className="flex items-center justify-between border-b border-gray-100 dark:border-zinc-800 pb-3">
                      <h4 className="text-sm font-sans font-bold text-zinc-800 dark:text-zinc-200">Weight Calculations</h4>
                      <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 font-bold bg-zinc-100 dark:bg-zinc-950 px-2 py-0.5 rounded">
                        Formula: D² / 162
                      </span>
                    </div>

                    {/* Weight Gauges */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-zinc-50 dark:bg-zinc-950 p-4 rounded-lg border border-gray-100 dark:border-zinc-850">
                        <span className="text-[10px] font-mono text-zinc-400 uppercase">Unit Weight</span>
                        <div className="text-base font-extrabold text-zinc-900 dark:text-zinc-50 font-mono mt-1">
                          {steelResults.unitWeightKgM.toFixed(3)} kg/m
                        </div>
                        <span className="text-[10px] text-zinc-400 font-mono block">
                          ({steelResults.unitWeightKgFt.toFixed(3)} kg/foot)
                        </span>
                      </div>

                      <div className="bg-zinc-50 dark:bg-zinc-950 p-4 rounded-lg border border-gray-100 dark:border-zinc-850">
                        <span className="text-[10px] font-mono text-zinc-400 uppercase">Single Bar Weight</span>
                        <div className="text-base font-extrabold text-zinc-900 dark:text-zinc-50 font-mono mt-1">
                          {steelResults.singleBarWeight.toFixed(2)} kg
                        </div>
                        <span className="text-[10px] text-zinc-400 font-mono block">
                          ({(steelResults.singleBarWeight * 2.20462).toFixed(1)} lbs)
                        </span>
                      </div>
                    </div>

                    <div className="p-5 bg-zinc-900 text-zinc-50 dark:bg-zinc-950/80 rounded-xl border border-zinc-800 text-center space-y-2">
                      <span className="text-xs text-zinc-400 font-mono uppercase tracking-wider block">Total Batch Weight</span>
                      
                      <div className="text-4xl font-extrabold text-white tracking-tight font-mono">
                        {steelResults.totalWeightKg.toFixed(2)} kg
                      </div>

                      <div className="flex justify-center gap-6 text-[11px] text-zinc-400 font-mono pt-1">
                        <span>~ {steelResults.totalWeightTonnes.toFixed(4)} Metric Tons</span>
                        <span>~ {steelResults.totalWeightLbs.toFixed(1)} lbs</span>
                      </div>
                    </div>

                    {/* Visual schematic of Bar diameter cross section */}
                    <div className="bg-zinc-50 dark:bg-zinc-950 p-4 rounded-xl border border-gray-150 dark:border-zinc-850 space-y-3">
                      <div className="flex items-center gap-1.5">
                        <Check className="h-4 w-4 text-emerald-500" />
                        <span className="text-xs font-sans font-bold text-zinc-800 dark:text-zinc-200">TMT Bar Properties Chart</span>
                      </div>
                      
                      <div className="flex items-center gap-4">
                        <svg className="h-10 w-10 text-zinc-400 shrink-0" viewBox="0 0 100 100">
                          <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="2" fill="none" />
                          <circle cx="50" cy="50" r={Math.min(38, 12 + steelDiameter * 0.7)} fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="4" />
                          <line x1="50" y1="10" x2="50" y2="90" stroke="currentColor" strokeWidth="1" strokeDasharray="3,3" />
                          <line x1="10" y1="50" x2="90" y2="50" stroke="currentColor" strokeWidth="1" strokeDasharray="3,3" />
                        </svg>
                        <div className="text-[11px] font-mono text-zinc-500 leading-normal">
                          Selected steel diameter: <strong>{steelDiameter}mm</strong>. For RCC slabs, 8mm to 12mm is standard. Column main pillars require at least 12mm to 16mm reinforcing bars to ensure tensile load integrity.
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            )}

            {/* 4. CONCRETE MIX RATIO PANEL */}
            {activeTab === 'mix' && (
              <div id="mix-calc-panel" className="space-y-6 animate-fade-in">
                <div className="border-b border-gray-200 dark:border-zinc-800 pb-4">
                  <h3 className="font-sans text-xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 flex items-center gap-2">
                    <Calculator className="h-5 w-5 text-emerald-600 dark:text-emerald-500" />
                    Concrete Nominal Mix Proportions Calculator
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1 font-sans">
                    Provides exact parts of cement, dry sand, and crushed aggregates required to batch compile concrete.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  {/* Inputs Column */}
                  <div className="md:col-span-5 space-y-4">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400">Concrete Grade Presets</h4>
                    
                    <div className="space-y-2">
                      <label className="text-xs font-sans font-semibold text-zinc-700 dark:text-zinc-300 block">Select Concrete Grade</label>
                      <select
                        id="mix-grade-select"
                        value={mixGrade}
                        onChange={(e) => setMixGrade(e.target.value)}
                        className="w-full rounded-lg border border-gray-300 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none"
                      >
                        <option value="M20">M20 (1:1.5:3) - Slab Columns & Beams</option>
                        <option value="M25">M25 (1:1:2) - Heavy Slabs & Commercial</option>
                        <option value="M15">M15 (1:2:4) - Floor pavement / RCC bedding</option>
                        <option value="M10">M10 (1:3:6) - Foundation levelling base</option>
                        <option value="M7.5">M7.5 (1:4:8) - Lean leveling base</option>
                        <option value="M5">M5 (1:5:10) - Lean sub-base bed</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-sans font-semibold text-zinc-700 dark:text-zinc-300 block">Required Wet Volume</label>
                      <div className="flex gap-2">
                        <input
                          id="mix-volume-input"
                          type="number"
                          step="0.1"
                          min="0.1"
                          value={mixVolume}
                          onChange={(e) => setMixVolume(Math.max(0.1, Number(e.target.value)))}
                          className="w-full rounded-lg border border-gray-300 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100"
                        />
                        <select
                          id="mix-unit-select"
                          value={mixUnit}
                          onChange={(e) => setMixUnit(e.target.value as 'm3' | 'cft')}
                          className="rounded-lg border border-gray-300 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2 py-2 text-xs font-mono"
                        >
                          <option value="m3">m³</option>
                          <option value="cft">cft</option>
                        </select>
                      </div>
                    </div>

                    {/* Recipe Detail Card */}
                    <div className="bg-emerald-50 dark:bg-emerald-950/20 rounded-xl p-4 border border-emerald-100 dark:border-emerald-950 space-y-1.5">
                      <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 uppercase tracking-wider font-bold">Grade Specification</span>
                      <h5 className="font-sans font-bold text-sm text-zinc-900 dark:text-zinc-100">{mixGrade} Mix Recommendation</h5>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-normal">
                        <strong>Application:</strong> {mixResults.spec}.
                      </p>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-normal">
                        <strong>Strength:</strong> {mixResults.designStrength}.
                      </p>
                    </div>
                  </div>

                  {/* Calculations Result Column */}
                  <div className="md:col-span-7 bg-white dark:bg-zinc-900 p-6 rounded-xl border border-gray-150 dark:border-zinc-850 space-y-6">
                    <h4 className="text-sm font-sans font-bold text-zinc-800 dark:text-zinc-200 border-b border-gray-100 dark:border-zinc-800 pb-3">
                      Volumetric Proportion Recipe
                    </h4>

                    {/* Symmetrical visualizer bar for ratio parts */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-[11px] font-mono text-zinc-400">
                        <span>Ratio Parts: {mixResults.ratioStr}</span>
                        <span>Dry volume coefficient: 1.54</span>
                      </div>
                      
                      <div className="h-5 rounded-md overflow-hidden flex text-xs text-white font-mono font-bold">
                        <div className="bg-blue-600 flex items-center justify-center text-center flex-1" title="Cement (1 Part)">
                          C (1)
                        </div>
                        <div className="bg-amber-600 flex items-center justify-center text-center" style={{ flexGrow: Number(mixResults.ratioStr.split(':')[1]) }} title="Sand">
                          S ({mixResults.ratioStr.split(':')[1]})
                        </div>
                        <div className="bg-zinc-600 flex items-center justify-center text-center" style={{ flexGrow: Number(mixResults.ratioStr.split(':')[2]) }} title="Aggregate">
                          A ({mixResults.ratioStr.split(':')[2]})
                        </div>
                      </div>
                    </div>

                    {/* Material breakdown lines */}
                    <div className="space-y-4 pt-2">
                      <div className="flex items-center justify-between border-b border-gray-100 dark:border-zinc-850 pb-2">
                        <span className="text-sm font-sans font-semibold text-zinc-700 dark:text-zinc-300">Cement Required</span>
                        <span className="font-mono font-bold text-blue-600 dark:text-blue-400 text-sm">
                          {mixResults.cementBags} Bags <span className="text-xs font-normal text-zinc-400">({mixResults.cementKgs} kg)</span>
                        </span>
                      </div>

                      <div className="flex items-center justify-between border-b border-gray-100 dark:border-zinc-850 pb-2">
                        <span className="text-sm font-sans font-semibold text-zinc-700 dark:text-zinc-300">Dry Fine Sand</span>
                        <span className="font-mono font-bold text-zinc-800 dark:text-zinc-100 text-sm">
                          {mixResults.sandCft.toFixed(1)} Cubic Feet <span className="text-xs font-normal text-zinc-400">({mixResults.sandM3.toFixed(2)} m³)</span>
                        </span>
                      </div>

                      <div className="flex items-center justify-between border-b border-gray-100 dark:border-zinc-850 pb-2">
                        <span className="text-sm font-sans font-semibold text-zinc-700 dark:text-zinc-300">Coarse Aggregates (10-20mm stone)</span>
                        <span className="font-mono font-bold text-zinc-800 dark:text-zinc-100 text-sm">
                          {mixResults.aggCft.toFixed(1)} Cubic Feet <span className="text-xs font-normal text-zinc-400">({mixResults.aggM3.toFixed(2)} m³)</span>
                        </span>
                      </div>

                      <div className="flex items-center justify-between border-b border-gray-100 dark:border-zinc-850 pb-2">
                        <span className="text-sm font-sans font-semibold text-zinc-700 dark:text-zinc-300">Recommended Water Ratio</span>
                        <span className="font-mono font-bold text-cyan-600 dark:text-cyan-400 text-sm">
                          ~ {mixResults.waterLiters} Liters <span className="text-xs font-normal text-zinc-400">(25L to 28L per bag)</span>
                        </span>
                      </div>
                    </div>

                    <div className="bg-zinc-50 dark:bg-zinc-950 p-4 rounded-xl border border-gray-150 dark:border-zinc-850">
                      <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider block mb-1">Standard Reference</span>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed font-sans">
                        Concrete wet volume reduces during hydration as cement slurry is absorbed into sand and gravel gaps. Order 54% more dry ingredient volumes than your actual structural space requirements.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 5. BUILDING COST ESTIMATOR PANEL */}
            {activeTab === 'building' && (
              <div id="building-calc-panel" className="space-y-6 animate-fade-in">
                <div className="border-b border-gray-200 dark:border-zinc-800 pb-4">
                  <h3 className="font-sans text-xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 flex items-center gap-2">
                    <Coins className="h-5 w-5 text-blue-600 dark:text-blue-500" />
                    Residential Building Construction Cost Estimator
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1 font-sans">
                    Estimates turn-key material and labor costs of structural construction based on floor area.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  {/* Inputs Column */}
                  <div className="md:col-span-5 space-y-4">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400">Project Parameters</h4>
                    
                    <div className="space-y-2">
                      <label className="text-xs font-sans font-semibold text-zinc-700 dark:text-zinc-300 block">Total Built-Up Floor Area (sq ft)</label>
                      <input
                        id="building-area-input"
                        type="number"
                        min="100"
                        step="50"
                        value={buildingArea}
                        onChange={(e) => setBuildingArea(Math.max(100, Number(e.target.value)))}
                        className="w-full rounded-lg border border-gray-300 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100 font-mono font-semibold"
                      />
                      <span className="text-[10px] text-zinc-400 block font-sans">E.g., 30ft x 50ft plot single floor is 1,500 sq ft.</span>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-sans font-semibold text-zinc-700 dark:text-zinc-300 block">Quality of Materials & Finish</label>
                      <select
                        id="building-quality-select"
                        value={buildingQuality}
                        onChange={(e) => setBuildingQuality(e.target.value as any)}
                        className="w-full rounded-lg border border-gray-300 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none"
                      >
                        <option value="budget">Budget (Economy materials, standard plumbing/paint)</option>
                        <option value="standard">Standard (Recommended quality, branded fittings)</option>
                        <option value="premium">Premium (Top-brand cement, teak doors, modular kitchen)</option>
                        <option value="luxury">Luxury / Ultra-Luxury (Designer marble, high-end automation)</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-sans font-semibold text-zinc-700 dark:text-zinc-300 block">Location Tier (Index factor)</label>
                      <select
                        id="building-city-select"
                        value={buildingCityTier}
                        onChange={(e) => setBuildingCityTier(e.target.value as any)}
                        className="w-full rounded-lg border border-gray-300 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none"
                      >
                        <option value="tier1">Tier 1 Metro (Mumbai, Bangalore, NY / High labor rate, +15%)</option>
                        <option value="tier2">Tier 2 Standard City (Flat baseline cost)</option>
                        <option value="tier3">Tier 3 Smaller Town / Rural (Lower labor costs, -10%)</option>
                      </select>
                    </div>

                    <div className="bg-zinc-50 dark:bg-zinc-950 p-4 rounded-xl border border-gray-150 dark:border-zinc-850 space-y-1">
                      <span className="text-[10px] font-mono text-zinc-400 uppercase block">Calculated Base Rate</span>
                      <div className="text-base font-extrabold text-zinc-800 dark:text-zinc-200">
                        {formatCurrency(buildingResults.calculatedRate)} <span className="text-xs font-normal text-zinc-400">per sq ft</span>
                      </div>
                    </div>
                  </div>

                  {/* Calculations Result Column */}
                  <div className="md:col-span-7 bg-white dark:bg-zinc-900 p-6 rounded-xl border border-gray-150 dark:border-zinc-850 space-y-6">
                    <div className="border-b border-gray-100 dark:border-zinc-800 pb-3 flex items-center justify-between">
                      <h4 className="text-sm font-sans font-bold text-zinc-800 dark:text-zinc-200">Estimated Total Cost</h4>
                      <span className="text-[11px] font-mono text-zinc-400">Turnkey delivery</span>
                    </div>

                    <div className="bg-blue-600/5 dark:bg-blue-500/10 p-5 rounded-xl border border-blue-500/20 text-center space-y-1">
                      <span className="text-xs text-blue-600 dark:text-blue-400 font-mono uppercase tracking-wider font-bold">Estimated Budget</span>
                      <div className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-zinc-50 tracking-tight font-sans">
                        {formatCurrency(buildingResults.totalCost)}
                      </div>
                      <p className="text-[10px] text-zinc-400 font-mono italic">
                        Estimated turnkey price including 18% labor & material supply.
                      </p>
                    </div>

                    {/* Breakdown Progress Bars */}
                    <div className="space-y-4">
                      <h5 className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 font-bold">Cost Breakdown Details</h5>
                      <div className="space-y-3">
                        {buildingResults.breakdown.map((item, index) => (
                          <div key={index} className="space-y-1">
                            <div className="flex justify-between text-xs font-sans">
                              <span className="text-zinc-600 dark:text-zinc-400 font-medium">{item.name}</span>
                              <span className="font-mono font-bold text-zinc-900 dark:text-zinc-100">{formatCurrency(item.cost)}</span>
                            </div>
                            <div className="w-full bg-zinc-150 dark:bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                              <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.percentage}%` }} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 6. BOREWELL DRILLING COST PANEL */}
            {activeTab === 'borewell' && (
              <div id="borewell-calc-panel" className="space-y-6 animate-fade-in">
                <div className="border-b border-gray-200 dark:border-zinc-800 pb-4">
                  <h3 className="font-sans text-xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 flex items-center gap-2">
                    <Database className="h-5 w-5 text-emerald-600 dark:text-emerald-500" />
                    Borewell Drilling & Pump Cost Estimator
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1 font-sans">
                    Estimates depth-wise drilling costs, casing pipe requirements, and water pump installation costs.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  {/* Inputs Column */}
                  <div className="md:col-span-5 space-y-4">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400">Drilling & Equipment specs</h4>
                    
                    <div className="space-y-2">
                      <label className="text-xs font-sans font-semibold text-zinc-700 dark:text-zinc-300 block">Target Borewell Depth (feet)</label>
                      <input
                        id="borewell-depth-input"
                        type="number"
                        step="10"
                        min="50"
                        max="2000"
                        value={borewellDepth}
                        onChange={(e) => setBorewellDepth(Math.max(50, Number(e.target.value)))}
                        className="w-full rounded-lg border border-gray-300 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100 font-mono font-semibold"
                      />
                      <span className="text-[10px] text-zinc-400 block font-sans">Depth depends on regional water-table levels (typical range 200–800ft).</span>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-sans font-semibold text-zinc-700 dark:text-zinc-300 block">Drill Diameter (inches)</label>
                      <select
                        id="borewell-diameter-select"
                        value={borewellDiameter}
                        onChange={(e) => setBorewellDiameter(e.target.value)}
                        className="w-full rounded-lg border border-gray-300 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100"
                      >
                        <option value="6.5">6.5 inches (Recommended Residential standard)</option>
                        <option value="6.0">6.0 inches</option>
                        <option value="4.5">4.5 inches (Mini drilling diameter)</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-xs font-sans font-semibold text-zinc-700 dark:text-zinc-300 block">Casing Depth (ft)</label>
                        <input
                          id="casing-depth-input"
                          type="number"
                          value={casingDepth}
                          onChange={(e) => setCasingDepth(Math.max(0, Number(e.target.value)))}
                          className="w-full rounded-lg border border-gray-300 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-sm text-zinc-900 dark:text-zinc-100"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-sans font-semibold text-zinc-700 dark:text-zinc-300 block">Casing Material</label>
                        <select
                          id="casing-type-select"
                          value={casingType}
                          onChange={(e) => setCasingType(e.target.value as any)}
                          className="w-full rounded-lg border border-gray-300 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100"
                        >
                          <option value="pvc">PVC Pipes</option>
                          <option value="ms">Mild Steel (MS)</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-xs font-sans font-semibold text-zinc-700 dark:text-zinc-300 block">Submersible Pump HP</label>
                        <select
                          id="pump-hp-select"
                          value={pumpHP}
                          onChange={(e) => setPumpHP(e.target.value)}
                          className="w-full rounded-lg border border-gray-300 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-sm text-zinc-900 dark:text-zinc-100"
                        >
                          <option value="1">1 HP (Up to 150 ft)</option>
                          <option value="2">2 HP (Up to 300 ft)</option>
                          <option value="3">3 HP (Up to 500 ft)</option>
                          <option value="5">5 HP (Deep water table)</option>
                        </select>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-sans font-semibold text-zinc-700 dark:text-zinc-300 block">Soil Profile</label>
                        <select
                          id="ground-type-select"
                          value={groundType}
                          onChange={(e) => setGroundType(e.target.value as any)}
                          className="w-full rounded-lg border border-gray-300 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100"
                        >
                          <option value="soft">Soft Sandy / Clay</option>
                          <option value="medium">Medium mixed gravel</option>
                          <option value="hard">Hard Granite rock (+35%)</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Calculations Result Column */}
                  <div className="md:col-span-7 bg-white dark:bg-zinc-900 p-6 rounded-xl border border-gray-150 dark:border-zinc-850 space-y-6">
                    <div className="border-b border-gray-100 dark:border-zinc-800 pb-3 flex items-center justify-between">
                      <h4 className="text-sm font-sans font-bold text-zinc-800 dark:text-zinc-200">Borewell Cost Breakdown</h4>
                      <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-0.5 rounded">
                        Est. drilling rate factored
                      </span>
                    </div>

                    <div className="bg-emerald-500/5 dark:bg-emerald-500/10 p-5 rounded-xl border border-emerald-500/20 text-center space-y-1">
                      <span className="text-xs text-emerald-600 dark:text-emerald-400 font-mono uppercase tracking-wider font-bold">Total Estimated Cost</span>
                      <div className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-zinc-50 tracking-tight font-sans">
                        {formatCurrency(borewellResults.totalBorewellEstimate)}
                      </div>
                      <p className="text-[10px] text-zinc-400 font-mono italic">
                        Turnkey cost including equipment installation.
                      </p>
                    </div>

                    <div className="space-y-3.5 pt-2">
                      <div className="flex items-center justify-between text-sm border-b border-gray-100 dark:border-zinc-850 pb-2">
                        <span className="font-medium text-zinc-700 dark:text-zinc-300">Drilling & Cleaning charges</span>
                        <span className="font-mono font-bold text-zinc-900 dark:text-zinc-100">
                          {formatCurrency(borewellResults.drillingCost)}
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-sm border-b border-gray-100 dark:border-zinc-850 pb-2">
                        <span className="font-medium text-zinc-700 dark:text-zinc-300">Casing pipe cost ({casingDepth} ft)</span>
                        <span className="font-mono font-bold text-zinc-900 dark:text-zinc-100">
                          {formatCurrency(borewellResults.casingCost)}
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-sm border-b border-gray-100 dark:border-zinc-850 pb-2">
                        <span className="font-medium text-zinc-700 dark:text-zinc-300">Submersible Pump & Cable cost ({pumpHP} HP)</span>
                        <span className="font-mono font-bold text-zinc-900 dark:text-zinc-100">
                          {formatCurrency(borewellResults.ratePumpCost)}
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-sm border-b border-gray-100 dark:border-zinc-850 pb-2">
                        <span className="font-medium text-zinc-700 dark:text-zinc-300">Flushing & bore cleaning</span>
                        <span className="font-mono font-bold text-zinc-900 dark:text-zinc-100">
                          {formatCurrency(borewellResults.flushingFees)}
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-sm border-b border-gray-100 dark:border-zinc-850 pb-2">
                        <span className="font-medium text-zinc-700 dark:text-zinc-300">Labor, setup & commissioning</span>
                        <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                          {formatCurrency(borewellResults.laborInstallation + borewellResults.transportFees)}
                        </span>
                      </div>
                    </div>

                    <div className="text-xs text-zinc-400 font-sans border-t border-gray-100 dark:border-zinc-800 pt-3 leading-relaxed">
                      💡 <strong>Note:</strong> Casing depth represents the soft soil layer depth until the rock strata is struck. MS steel casing is recommended if the soil contains highly abrasive gravel beds.
                    </div>
                  </div>
                </div>
              </div>
            )}

            </div>
          </div>
        </div>
      )}
    </div>
  );
}
