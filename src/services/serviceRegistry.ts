import { IIncidentService } from '../features/incidents/services/incidentService';
import { MockIncidentService } from '../features/incidents/services/mockIncidentService';
import { SNIncidentService } from '../features/incidents/services/snIncidentService';
import { ICatalogService } from '../features/catalog/services/catalogService';
import { MockCatalogService } from '../features/catalog/services/mockCatalogService';
import { SNCatalogService } from '../features/catalog/services/snCatalogService';

const USE_MOCK = process.env.EXPO_PUBLIC_USE_MOCK === 'true';

class ServiceRegistry {
  public incidentService: IIncidentService;
  public catalogService: ICatalogService;

  constructor() {
    this.incidentService = USE_MOCK ? new MockIncidentService() : new SNIncidentService();
    this.catalogService = USE_MOCK ? new MockCatalogService() : new SNCatalogService();
  }
}

export const services = new ServiceRegistry();
