import React from 'react';
import { 
  Wrench, Bot, Code2, GraduationCap, Users, Star, Trophy, 
  Medal, Award, BookOpen, ExternalLink, Eye, LayoutGrid, 
  FileText, Calendar, Check, HeartHandshake, Mail, Phone, MapPin 
} from 'lucide-react';
import { FaGithub, FaLinkedin, FaFacebook, FaWhatsapp } from 'react-icons/fa';

export const IconRenderer = ({ iconName, size = 20, className = '' }) => {
  const iconMap = {
    Wrench: <Wrench size={size} className={className} />,
    Bot: <Bot size={size} className={className} />,
    Code2: <Code2 size={size} className={className} />,
    GraduationCap: <GraduationCap size={size} className={className} />,
    Users: <Users size={size} className={className} />,
    Star: <Star size={size} className={className} />,
    Trophy: <Trophy size={size} className={className} />,
    Medal: <Medal size={size} className={className} />,
    Award: <Award size={size} className={className} />,
    BookOpen: <BookOpen size={size} className={className} />,
    ExternalLink: <ExternalLink size={size} className={className} />,
    Eye: <Eye size={size} className={className} />,
    LayoutGrid: <LayoutGrid size={size} className={className} />,
    FileText: <FileText size={size} className={className} />,
    Calendar: <Calendar size={size} className={className} />,
    Check: <Check size={size} className={className} />,
    HeartHandshake: <HeartHandshake size={size} className={className} />,
    Mail: <Mail size={size} className={className} />,
    Phone: <Phone size={size} className={className} />,
    MapPin: <MapPin size={size} className={className} />,
    FaGithub: <FaGithub size={size} className={className} />,
    FaLinkedin: <FaLinkedin size={size} className={className} />,
    FaFacebook: <FaFacebook size={size} className={className} />,
    FaWhatsapp: <FaWhatsapp size={size} className={className} />
  };

  return iconMap[iconName] || <Star size={size} className={className} />;
};

export default IconRenderer;
