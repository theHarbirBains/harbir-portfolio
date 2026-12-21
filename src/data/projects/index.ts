// Every project, in the order the Projects grid shows them: Progresso first.
import type { Project } from '../types';
import { progresso } from './progresso';
import { sdm } from './sdm';
import { stockflow } from './stockflow';
import { rahimstudios } from './rahimstudios';

export const projects: Project[] = [progresso, sdm, stockflow, rahimstudios];
